// Synthetic trigger: deliberate Clippy lints prove Clippy ran.
pub fn canary_flag() -> bool {
    if true {
        true
    } else {
        false
    }
}

pub fn answer() -> i32 {
    return 42;
}
