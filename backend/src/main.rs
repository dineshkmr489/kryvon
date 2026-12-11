use axum::{
    extract::{Path, State},
    http::{header, HeaderMap, HeaderValue, StatusCode},
    response::IntoResponse,
    routing::{delete, get, post},
    Json, Router,
};
use chrono::Utc;
use serde::{Deserialize, Serialize};
use std::{
    collections::HashSet,
    fs,
    net::SocketAddr,
    path::PathBuf,
    sync::{Arc, Mutex},
};
use tower_http::{cors::CorsLayer, services::ServeDir};
use uuid::Uuid;

#[derive(Clone)]
struct AppState {
    data_dir: PathBuf,
    write_lock: Arc<Mutex<()>>,
    admin_user: String,
    admin_pass: String,
    sessions: Arc<Mutex<HashSet<String>>>,
}

#[derive(Serialize)]
struct HealthResponse {
    status: &'static str,
    service: &'static str,
    runtime: &'static str,
    deployment_modes: [&'static str; 4],
    timestamp: String,
}

#[derive(Deserialize)]
struct InquiryRequest {
    full_name: String,
    company_name: String,
    phone: String,
    sector: Option<String>,
    deployment_preference: Option<String>,
    services: Vec<String>,
    message: Option<String>,
}

#[derive(Serialize, Deserialize, Clone)]
struct StoredInquiry {
    reference_id: String,
    received_at: String,
    full_name: String,
    company_name: String,
    phone: String,
    sector: String,
    deployment_preference: String,
    services: Vec<String>,
    message: String,
}

#[derive(Serialize)]
struct InquiryResponse {
    ok: bool,
    reference_id: String,
    message: String,
}

#[derive(Deserialize, Serialize, Clone)]
struct CookieConsentRequest {
    essential: bool,
    analytics: bool,
    functional: bool,
}

#[derive(Serialize, Deserialize)]
struct StoredConsent {
    consent_id: String,
    policy_version: String,
    recorded_at: String,
    essential: bool,
    analytics: bool,
    functional: bool,
}

#[derive(Deserialize)]
struct AdminLoginRequest {
    username: String,
    password: String,
}

#[derive(Serialize, Deserialize, Clone)]
struct CustomNewsItem {
    id: String,
    category: String,
    title: String,
    date: String,
    time: String,
    #[serde(rename = "readTime")]
    read_time: String,
    summary: String,
    takeaway: String,
    body: Vec<String>,
}

#[derive(Serialize)]
struct EhsModule {
    code: &'static str,
    name: &'static str,
    category: &'static str,
    on_prem_ready: bool,
}

fn extract_session_token(headers: &HeaderMap) -> Option<String> {
    let cookie_header = headers.get(header::COOKIE)?.to_str().ok()?;
    for part in cookie_header.split(';') {
        let trimmed = part.trim();
        if let Some(val) = trimmed.strip_prefix("kryvon_admin_session=") {
            return Some(val.to_string());
        }
    }
    None
}

fn is_authenticated(state: &AppState, headers: &HeaderMap) -> bool {
    if let Some(token) = extract_session_token(headers) {
        let sessions = state.sessions.lock().expect("sessions lock poisoned");
        return sessions.contains(&token);
    }
    false
}

async fn health_handler() -> Json<HealthResponse> {
    Json(HealthResponse {
        status: "ok",
        service: "kryvon-server",
        runtime: "rust-axum",
        deployment_modes: ["On-Premises Server", "AWS", "Microsoft Azure", "Google Cloud (GCP)"],
        timestamp: Utc::now().to_rfc3339(),
    })
}

async fn ehs_modules_handler() -> Json<Vec<EhsModule>> {
    Json(vec![
        EhsModule { code: "EHS-01", name: "Incident, Unsafe Act (UA), Unsafe Condition (UC) & Near-Miss", category: "Core Safety", on_prem_ready: true },
        EhsModule { code: "EHS-02", name: "Digital Permit to Work (e-PTW) & LOTO", category: "High-Risk Work", on_prem_ready: true },
        EhsModule { code: "EHS-03", name: "Safety Audits, Asset Checklists & CAPA Tracker", category: "Compliance", on_prem_ready: true },
        EhsModule { code: "EHS-04", name: "HIRA (Hazard Identification & Risk Assessment) & MoC/PSSR", category: "Risk Control", on_prem_ready: true },
        EhsModule { code: "EHS-05", name: "Contractor Safety, Gate Induction & Visitor Pass", category: "Workforce Safety", on_prem_ready: true },
        EhsModule { code: "EHS-06", name: "PPE Inventory, Safety Training, TBT & Kaizen Logs", category: "Culture & Training", on_prem_ready: true },
        EhsModule { code: "EHS-07", name: "IoT Gas, Temperature, Noise & Machine Interlock Alerts", category: "Industrial IoT", on_prem_ready: true },
        EhsModule { code: "EHS-08", name: "Occupational Health, Environment KPIs & Audit-Ready PDFs", category: "Reporting", on_prem_ready: true },
    ])
}

async fn create_inquiry_handler(
    State(state): State<AppState>,
    Json(payload): Json<InquiryRequest>,
) -> impl IntoResponse {
    if payload.full_name.trim().is_empty()
        || payload.company_name.trim().is_empty()
        || payload.phone.trim().is_empty()
    {
        return (
            StatusCode::BAD_REQUEST,
            Json(InquiryResponse {
                ok: false,
                reference_id: String::new(),
                message: "Name, company name, and phone number are required.".to_string(),
            }),
        );
    }

    let short_id = &Uuid::new_v4().to_string()[..8].to_uppercase();
    let reference_id = format!("KRV-{}", short_id);

    let record = StoredInquiry {
        reference_id: reference_id.clone(),
        received_at: Utc::now().to_rfc3339(),
        full_name: payload.full_name.trim().to_string(),
        company_name: payload.company_name.trim().to_string(),
        phone: payload.phone.trim().to_string(),
        sector: payload.sector.unwrap_or_else(|| "Manufacturing".to_string()),
        deployment_preference: payload
            .deployment_preference
            .unwrap_or_else(|| "On-Premises Plant Server".to_string()),
        services: payload.services,
        message: payload.message.unwrap_or_default().trim().to_string(),
    };

    if let Err(err) = append_json_record(&state, "inquiries.json", &record) {
        eprintln!("Failed to persist inquiry: {err}");
        return (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(InquiryResponse {
                ok: false,
                reference_id: String::new(),
                message: "Could not save inquiry on server.".to_string(),
            }),
        );
    }

    (
        StatusCode::CREATED,
        Json(InquiryResponse {
            ok: true,
            reference_id: reference_id.clone(),
            message: format!(
                "Thank you, {}! Request {} for {} has been logged by Kryvon's Rust backend.",
                record.full_name, reference_id, record.company_name
            ),
        }),
    )
}

async fn cookie_consent_handler(
    State(state): State<AppState>,
    Json(payload): Json<CookieConsentRequest>,
) -> impl IntoResponse {
    let consent_id = Uuid::new_v4().to_string();
    let record = StoredConsent {
        consent_id: consent_id.clone(),
        policy_version: "2026.1".to_string(),
        recorded_at: Utc::now().to_rfc3339(),
        essential: true,
        analytics: payload.analytics,
        functional: payload.functional,
    };

    let _ = append_json_record(&state, "consent_log.json", &record);

    let cookie_val = format!(
        "kryvon_cookie_consent=v2026.1|e:1|a:{}|f:{}; Path=/; Max-Age=15552000; SameSite=Lax",
        if payload.analytics { 1 } else { 0 },
        if payload.functional { 1 } else { 0 }
    );

    let mut headers = HeaderMap::new();
    if let Ok(val) = HeaderValue::from_str(&cookie_val) {
        headers.insert(header::SET_COOKIE, val);
    }

    (
        StatusCode::OK,
        headers,
        Json(serde_json::json!({
            "ok": true,
            "consent_id": consent_id,
            "policy_version": "2026.1"
        })),
    )
}

/* ==========================================================================
   Admin Authentication & Management Endpoints
   ========================================================================== */
async fn admin_login_handler(
    State(state): State<AppState>,
    Json(payload): Json<AdminLoginRequest>,
) -> impl IntoResponse {
    if payload.username.trim() == state.admin_user && payload.password == state.admin_pass {
        let token = Uuid::new_v4().to_string();
        state.sessions.lock().expect("sessions lock poisoned").insert(token.clone());

        let cookie = format!(
            "kryvon_admin_session={token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=28800"
        );
        let mut headers = HeaderMap::new();
        if let Ok(val) = HeaderValue::from_str(&cookie) {
            headers.insert(header::SET_COOKIE, val);
        }

        return (
            StatusCode::OK,
            headers,
            Json(serde_json::json!({
                "ok": true,
                "user": state.admin_user,
                "role": "Administrator"
            })),
        );
    }

    (
        StatusCode::UNAUTHORIZED,
        HeaderMap::new(),
        Json(serde_json::json!({
            "ok": false,
            "message": "Invalid admin username or password."
        })),
    )
}

async fn admin_logout_handler(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> impl IntoResponse {
    if let Some(token) = extract_session_token(&headers) {
        state.sessions.lock().expect("sessions lock poisoned").remove(&token);
    }
    let mut resp_headers = HeaderMap::new();
    if let Ok(val) = HeaderValue::from_str(
        "kryvon_admin_session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0",
    ) {
        resp_headers.insert(header::SET_COOKIE, val);
    }
    (StatusCode::OK, resp_headers, Json(serde_json::json!({ "ok": true })))
}

async fn admin_me_handler(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> impl IntoResponse {
    if is_authenticated(&state, &headers) {
        (
            StatusCode::OK,
            Json(serde_json::json!({
                "authenticated": true,
                "user": state.admin_user,
                "role": "Administrator"
            })),
        )
    } else {
        (
            StatusCode::UNAUTHORIZED,
            Json(serde_json::json!({ "authenticated": false })),
        )
    }
}

async fn admin_inquiries_handler(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> impl IntoResponse {
    if !is_authenticated(&state, &headers) {
        return (StatusCode::UNAUTHORIZED, Json(serde_json::json!({ "ok": false })));
    }
    let items = read_json_array(&state, "inquiries.json");
    (StatusCode::OK, Json(serde_json::json!({ "ok": true, "inquiries": items })))
}

async fn admin_consents_handler(
    State(state): State<AppState>,
    headers: HeaderMap,
) -> impl IntoResponse {
    if !is_authenticated(&state, &headers) {
        return (StatusCode::UNAUTHORIZED, Json(serde_json::json!({ "ok": false })));
    }
    let items = read_json_array(&state, "consent_log.json");
    (StatusCode::OK, Json(serde_json::json!({ "ok": true, "consents": items })))
}

async fn list_custom_news_handler(State(state): State<AppState>) -> Json<serde_json::Value> {
    let items = read_json_array(&state, "custom_news.json");
    Json(serde_json::json!({ "ok": true, "news": items }))
}

async fn publish_news_handler(
    State(state): State<AppState>,
    headers: HeaderMap,
    Json(item): Json<CustomNewsItem>,
) -> impl IntoResponse {
    if !is_authenticated(&state, &headers) {
        return (StatusCode::UNAUTHORIZED, Json(serde_json::json!({ "ok": false })));
    }
    if let Err(err) = append_json_record(&state, "custom_news.json", &item) {
        eprintln!("Failed to save custom news: {err}");
        return (
            StatusCode::INTERNAL_SERVER_ERROR,
            Json(serde_json::json!({ "ok": false, "message": "Failed to save article." })),
        );
    }
    (StatusCode::CREATED, Json(serde_json::json!({ "ok": true, "item": item })))
}

async fn delete_news_handler(
    State(state): State<AppState>,
    headers: HeaderMap,
    Path(id): Path<String>,
) -> impl IntoResponse {
    if !is_authenticated(&state, &headers) {
        return (StatusCode::UNAUTHORIZED, Json(serde_json::json!({ "ok": false })));
    }
    let _guard = state.write_lock.lock().expect("write lock poisoned");
    let path = state.data_dir.join("custom_news.json");
    if path.exists() {
        if let Ok(raw) = fs::read_to_string(&path) {
            if let Ok(mut items) = serde_json::from_str::<Vec<serde_json::Value>>(&raw) {
                items.retain(|v| v.get("id").and_then(|s| s.as_str()) != Some(id.as_str()));
                let _ = fs::write(&path, serde_json::to_string_pretty(&items).unwrap_or_else(|_| "[]".into()));
            }
        }
    }
    (StatusCode::OK, Json(serde_json::json!({ "ok": true })))
}

fn read_json_array(state: &AppState, filename: &str) -> Vec<serde_json::Value> {
    let path = state.data_dir.join(filename);
    if !path.exists() {
        return Vec::new();
    }
    fs::read_to_string(path)
        .ok()
        .and_then(|raw| serde_json::from_str(&raw).ok())
        .unwrap_or_default()
}

fn append_json_record<T: Serialize + for<'de> Deserialize<'de>>(
    state: &AppState,
    filename: &str,
    record: &T,
) -> std::io::Result<()> {
    let _guard = state.write_lock.lock().expect("write lock poisoned");
    fs::create_dir_all(&state.data_dir)?;
    let path = state.data_dir.join(filename);

    let mut items: Vec<serde_json::Value> = if path.exists() {
        let raw = fs::read_to_string(&path)?;
        serde_json::from_str(&raw).unwrap_or_default()
    } else {
        Vec::new()
    };

    items.push(serde_json::to_value(record).unwrap_or(serde_json::Value::Null));
    let pretty = serde_json::to_string_pretty(&items).unwrap_or_else(|_| "[]".to_string());
    fs::write(path, pretty)?;
    Ok(())
}

#[tokio::main]
async fn main() {
    let port: u16 = std::env::var("KRYVON_PORT")
        .ok()
        .and_then(|v| v.parse().ok())
        .unwrap_or(8080);

    let static_dir = std::env::var("KRYVON_STATIC_DIR").unwrap_or_else(|_| "..".to_string());
    let data_dir = PathBuf::from(
        std::env::var("KRYVON_DATA_DIR").unwrap_or_else(|_| "./data".to_string()),
    );
    let admin_user = std::env::var("KRYVON_ADMIN_USER").unwrap_or_else(|_| "admin@kryvon.in".to_string());
    let admin_pass = std::env::var("KRYVON_ADMIN_PASS").unwrap_or_else(|_| "Kryvon@2026".to_string());

    let state = AppState {
        data_dir,
        write_lock: Arc::new(Mutex::new(())),
        admin_user,
        admin_pass,
        sessions: Arc::new(Mutex::new(HashSet::new())),
    };

    let app = Router::new()
        .route("/api/health", get(health_handler))
        .route("/api/ehs-modules", get(ehs_modules_handler))
        .route("/api/inquiries", post(create_inquiry_handler))
        .route("/api/cookie-consent", post(cookie_consent_handler))
        .route("/api/news", get(list_custom_news_handler))
        .route("/api/admin/login", post(admin_login_handler))
        .route("/api/admin/logout", post(admin_logout_handler))
        .route("/api/admin/me", get(admin_me_handler))
        .route("/api/admin/inquiries", get(admin_inquiries_handler))
        .route("/api/admin/consents", get(admin_consents_handler))
        .route("/api/admin/news", post(publish_news_handler))
        .route("/api/admin/news/:id", delete(delete_news_handler))
        .with_state(state)
        .fallback_service(ServeDir::new(static_dir))
        .layer(CorsLayer::permissive());

    let addr = SocketAddr::from(([0, 0, 0, 0], port));
    println!("Kryvon Rust server running on http://localhost:{port}");

    let listener = tokio::net::TcpListener::bind(addr)
        .await
        .expect("failed to bind TCP listener");
    axum::serve(listener, app)
        .await
        .expect("server error");
}
