#!/usr/bin/env python3
"""Send real X11 input events (XTest) so Chrome treats them as user input.

Usage:
  xinput.py key ctrl+shift+y
  xinput.py key Escape
  xinput.py click X Y [button]
  xinput.py move X Y
  xinput.py shot PATH
"""
import sys
import time

from Xlib import X, XK, display
from Xlib.ext import xtest

KEYSYMS = {
    "ctrl": "Control_L",
    "control": "Control_L",
    "shift": "Shift_L",
    "alt": "Alt_L",
    "escape": "Escape",
    "esc": "Escape",
    "down": "Down",
    "up": "Up",
    "left": "Left",
    "right": "Right",
    "return": "Return",
    "enter": "Return",
}


def keycode(disp, name):
    keysym_name = KEYSYMS.get(name.lower(), name)
    keysym = XK.string_to_keysym(keysym_name)
    if keysym == 0 and len(name) == 1:
        keysym = ord(name.lower())
    code = disp.keysym_to_keycode(keysym)
    if code == 0:
        raise SystemExit(f"no keycode for {name}")
    return code


def send_key(disp, combo):
    codes = [keycode(disp, part) for part in combo.split("+")]
    for code in codes:
        xtest.fake_input(disp, X.KeyPress, code)
        disp.sync()
        time.sleep(0.05)
    time.sleep(0.08)
    for code in reversed(codes):
        xtest.fake_input(disp, X.KeyRelease, code)
        disp.sync()
        time.sleep(0.05)


def move(disp, x, y):
    root = disp.screen().root
    root.warp_pointer(x, y)
    disp.sync()


def click(disp, x, y, button):
    move(disp, x, y)
    time.sleep(0.1)
    xtest.fake_input(disp, X.ButtonPress, button)
    disp.sync()
    time.sleep(0.08)
    xtest.fake_input(disp, X.ButtonRelease, button)
    disp.sync()


def main():
    if len(sys.argv) < 2:
        raise SystemExit(__doc__)
    action = sys.argv[1]
    if action == "shot":
        import mss
        import mss.tools

        with mss.mss() as sct:
            shot = sct.grab(sct.monitors[0])
            mss.tools.to_png(shot.rgb, shot.size, output=sys.argv[2])
        return
    disp = display.Display()
    if action == "key":
        send_key(disp, sys.argv[2])
    elif action == "click":
        click(disp, int(sys.argv[2]), int(sys.argv[3]),
              int(sys.argv[4]) if len(sys.argv) > 4 else 1)
    elif action == "move":
        move(disp, int(sys.argv[2]), int(sys.argv[3]))
    else:
        raise SystemExit(f"unknown action {action}")
    disp.close()


if __name__ == "__main__":
    main()
