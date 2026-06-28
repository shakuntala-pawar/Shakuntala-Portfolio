import os
from dotenv import load_dotenv
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from flask import Flask, render_template, request, jsonify, send_from_directory


load_dotenv()

app = Flask(__name__)

# ── Email config ─────────────────────────────────────────────
# Set these two environment variables before running:
#   GMAIL_USER         → your Gmail address  e.g. pawarshakuntala486@gmail.com
#   GMAIL_APP_PASSWORD → 16-character Gmail App Password (NOT your login password)
GMAIL_USER     = os.environ.get("GMAIL_USER", "")
GMAIL_PASSWORD = os.environ.get("GMAIL_APP_PASSWORD", "")

def send_email_notification(sender_name: str, sender_email: str, message: str) -> bool:
    """Send a contact-form notification to GMAIL_USER. Returns True on success."""
    if not GMAIL_USER or not GMAIL_PASSWORD:
        # Credentials not set — just log to terminal
        print(
            f"\n[Contact Form — email NOT sent, credentials missing]\n"
            f"  From   : {sender_name} <{sender_email}>\n"
            f"  Message: {message}\n"
        )
        return True

    # ── Build HTML + plain-text email ────────────────────────
    subject = f"Portfolio Contact: Message from {sender_name}"

    plain = (
        f"New message from your portfolio contact form:\n\n"
        f"Name   : {sender_name}\n"
        f"Email  : {sender_email}\n"
        f"Message:\n{message}\n"
    )

    html = f"""
    <html><body style="font-family:Arial,sans-serif;max-width:560px;margin:40px auto;color:#1E293B;">
      <div style="background:#0F172A;padding:28px 32px;border-radius:12px 12px 0 0;">
        <h2 style="color:#3B82F6;margin:0;font-size:1.3rem;">New Portfolio Message</h2>
      </div>
      <div style="border:1px solid #E2E8F0;border-top:none;border-radius:0 0 12px 12px;padding:28px 32px;">
        <p style="margin:0 0 8px;"><strong>Name:</strong> {sender_name}</p>
        <p style="margin:0 0 8px;"><strong>Email:</strong>
          <a href="mailto:{sender_email}" style="color:#3B82F6;">{sender_email}</a></p>
        <hr style="border:none;border-top:1px solid #E2E8F0;margin:20px 0;"/>
        <p style="margin:0 0 6px;"><strong>Message:</strong></p>
        <p style="background:#F8FAFC;padding:16px;border-radius:8px;
                  border-left:3px solid #3B82F6;line-height:1.7;margin:0;">
          {message.replace(chr(10), "<br>")}
        </p>
        <p style="margin:24px 0 0;font-size:0.85rem;color:#94A3B8;">
          Sent from your portfolio contact form
        </p>
      </div>
    </body></html>
    """

    msg = MIMEMultipart("alternative")
    msg["Subject"]  = subject
    msg["From"]     = GMAIL_USER
    msg["To"]       = GMAIL_USER
    msg["Reply-To"] = sender_email
    msg.attach(MIMEText(plain, "plain"))
    msg.attach(MIMEText(html,  "html"))

    # ── Send via Gmail SMTP SSL ──────────────────────────────
    with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=10) as smtp:
        smtp.login(GMAIL_USER, GMAIL_PASSWORD)
        smtp.sendmail(GMAIL_USER, GMAIL_USER, msg.as_string())

    return True


# ── Routes ───────────────────────────────────────────────────
@app.route("/")
def index():
    return render_template("index.html")


@app.route("/download-resume")
def download_resume():
    return send_from_directory(
        os.path.join(app.root_path, "static"),
        "resume.pdf",
        as_attachment=True,
        download_name="Shakuntala_Pawar_Resume.pdf",
    )


@app.route("/contact", methods=["POST"])
def contact():
    data    = request.get_json(silent=True) or {}
    name    = data.get("name",    "").strip()
    email   = data.get("email",   "").strip()
    message = data.get("message", "").strip()

    if not name or not email or not message:
        return jsonify({"success": False, "error": "All fields are required."}), 400

    try:
        send_email_notification(name, email, message)
        return jsonify({
            "success": True,
            "message": "Message sent! I'll get back to you soon.",
        })
    except smtplib.SMTPAuthenticationError:
        return jsonify({
            "success": False,
            "error": "Email config error. Please contact me directly at pawarshakuntala486@gmail.com",
        }), 500
    except Exception as exc:
        print(f"[Email error] {exc}")
        return jsonify({
            "success": False,
            "error": "Could not send. Please email me at pawarshakuntala486@gmail.com",
        }), 500


if __name__ == "__main__":
    app.run(debug=True, port=5000)
