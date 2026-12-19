#!/usr/bin/env python3
"""1-click offline launcher for 'Sổ tay Hội đồng · NCKH 2027'."""
import shutil
import socket
import subprocess
import sys
import time
from pathlib import Path

HOST = "127.0.0.1"
PORT = 18727
URL = f"http://{HOST}:{PORT}"
APP_DIR = Path(__file__).resolve().parent.parent


def is_listening(host: str, port: int) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(0.3)
        return s.connect_ex((host, port)) == 0


def start_server() -> None:
    subprocess.Popen(
        [
            sys.executable,
            "-m",
            "http.server",
            str(PORT),
            "--bind",
            HOST,
            "--directory",
            str(APP_DIR),
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        stdin=subprocess.DEVNULL,
        start_new_session=True,
    )
    deadline = time.time() + 3.0
    while time.time() < deadline:
        if is_listening(HOST, PORT):
            return
        time.sleep(0.1)


def open_browser() -> None:
    chrome = shutil.which("google-chrome") or shutil.which("chromium") or shutil.which("chromium-browser")
    if chrome:
        subprocess.Popen(
            [chrome, f"--app={URL}"],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            start_new_session=True,
        )
        return
    xdg = shutil.which("xdg-open")
    if xdg:
        subprocess.Popen(
            [xdg, URL],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            start_new_session=True,
        )


def main() -> None:
    if not is_listening(HOST, PORT):
        start_server()
    open_browser()


if __name__ == "__main__":
    main()
