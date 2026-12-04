//! webstudio Baddyy — Tauri 2 core. The UI and all site logic live in the shared web bundle;
//! the native side only grants file system, dialog and CORS-free HTTP access (local AI, DNS checks).

#[tauri::command]
fn app_info() -> serde_json::Value {
    serde_json::json!({
        "name": "webstudio Baddyy",
        "identifier": "com.webstudiobaddyy.app",
        "version": env!("CARGO_PKG_VERSION"),
        "os": std::env::consts::OS,
    })
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_fs::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_http::init())
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![app_info])
        .run(tauri::generate_context!())
        .expect("error while running webstudio Baddyy");
}
