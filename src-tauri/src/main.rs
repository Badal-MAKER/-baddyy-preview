// webstudio Baddyy — Windows desktop shell. Hide the console window in release builds.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    webstudio_baddyy_lib::run()
}
