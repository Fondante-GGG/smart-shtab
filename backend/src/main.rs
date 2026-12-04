// Временный бэкенд: отдаёт демонстрационные данные из schedule.json, без базы.
use axum::{extract::State, routing::get, Json, Router};
use serde::{Deserialize, Serialize};
use std::sync::Arc;

#[derive(Serialize, Deserialize)]
struct Schedule {
    statuses: Vec<String>,
    groups: Vec<String>,
    lessons: Vec<Lesson>,
}

#[derive(Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct Lesson {
    id: u32,
    date: String,
    start: String,
    end: String,
    title: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    short_title: Option<String>,
    group: String,
    status: String,
    teacher: String,
    source: String,
    listed: bool,
    #[serde(skip_serializing_if = "Option::is_none")]
    discipline: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    place: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    detail_status: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    history: Option<History>,
}

#[derive(Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
struct History {
    before: String,
    after: String,
    reason: String,
    author: String,
    changed_at: String,
}

async fn schedule(State(data): State<Arc<Schedule>>) -> Json<Arc<Schedule>> {
    Json(data)
}

#[tokio::main]
async fn main() {
    let data: Schedule =
        serde_json::from_str(include_str!("../schedule.json")).expect("ошибка в schedule.json");

    let app = Router::new()
        .route("/api/schedule", get(schedule))
        .with_state(Arc::new(data));

    let addr = std::env::var("ADDR").unwrap_or_else(|_| "127.0.0.1:4000".into());
    let listener = tokio::net::TcpListener::bind(&addr)
        .await
        .expect("не удалось занять адрес");
    println!("Бэкенд слушает {addr}");
    axum::serve(listener, app).await.expect("сервер упал");
}
