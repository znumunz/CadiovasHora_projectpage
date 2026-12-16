import os
from flask import Flask, send_from_directory

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DOCS_DIR = os.path.join(BASE_DIR, "docs")

# ให้ Flask เสิร์ฟไฟล์ทั้งหมดใน docs/ (style.css, script.js, assets/...) ที่ path เดิม
app = Flask(__name__, static_folder=DOCS_DIR, static_url_path="")


@app.route("/CadiovasHora")
def index():
    return send_from_directory(DOCS_DIR, "index.html")


if __name__ == "__main__":   # run code
    # debug=True ใช้ตอนทดสอบเท่านั้น ถ้าเปิดให้คนทั่วไปเข้า ให้เปลี่ยนเป็น debug=False
    app.run(host="0.0.0.0", debug=True, port=5001)
