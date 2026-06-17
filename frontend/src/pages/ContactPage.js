import React, { useState } from 'react';
import Layout from '../components/layout/Layout';
import { toast } from 'react-toastify';

const ContactPage = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      toast.success('Message sent! We will get back to you within 24 hours.');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  const inputStyle = {
    width: '100%',
    padding: '14px 16px',
    borderRadius: 10,
    border: '1px solid #e5e7eb',
    fontSize: 14,
    background: '#fff',
    transition: 'all 0.2s ease',
    outline: 'none',
  };

  return (
    <Layout>
      <div
        style={{
          minHeight: '100vh',
          background: '#f7f8fc',
          padding: '60px 20px',
        }}
      >
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: 50 }}>
            <h1 style={{ fontSize: 34, fontWeight: 800, color: '#111827' }}>
              Contact Us
            </h1>
            <p style={{ color: '#6b7280', marginTop: 10 }}>
              Got a question, suggestion, or just want to say hi?
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.3fr 1fr',
              gap: 30,
            }}
          >
            {/* LEFT — FORM */}
            <div
              style={{
                background: '#fff',
                padding: 30,
                borderRadius: 16,
                boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
              }}
            >
              <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: 16 }}>
                  <input
                    style={inputStyle}
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    onFocus={(e) =>
                      (e.target.style.borderColor = '#6366f1')
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = '#e5e7eb')
                    }
                    required
                  />
                </div>

                <div style={{ marginBottom: 16 }}>
                  <input
                    type="email"
                    style={inputStyle}
                    placeholder="Email address"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    onFocus={(e) =>
                      (e.target.style.borderColor = '#6366f1')
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = '#e5e7eb')
                    }
                    required
                  />
                </div>

                <div style={{ marginBottom: 16 }}>
                  <input
                    style={inputStyle}
                    placeholder="Subject"
                    value={form.subject}
                    onChange={(e) =>
                      setForm({ ...form, subject: e.target.value })
                    }
                    onFocus={(e) =>
                      (e.target.style.borderColor = '#6366f1')
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = '#e5e7eb')
                    }
                    required
                  />
                </div>

                <div style={{ marginBottom: 20 }}>
                  <textarea
                    style={{ ...inputStyle, height: 140 }}
                    placeholder="Write your message..."
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    onFocus={(e) =>
                      (e.target.style.borderColor = '#6366f1')
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = '#e5e7eb')
                    }
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: 10,
                    border: 'none',
                    background: loading ? '#9ca3af' : '#6366f1',
                    color: '#fff',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: '0.2s',
                  }}
                >
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>

            {/* RIGHT — INFO PANEL */}
            <div
              style={{
                background: '#fff',
                padding: 30,
                borderRadius: 16,
                boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column',
                gap: 25,
              }}
            >
              {/* Call */}
              <div>
                <h3 style={{ marginBottom: 10, fontSize: 16 }}>
                  📞 Call us
                </h3>
                <p style={{ color: '#4b5563' }}>042-36400081</p>
              </div>

              <div style={{ borderTop: '1px solid #eee' }} />

              {/* Email */}
              <div>
                <h3 style={{ marginBottom: 10, fontSize: 16 }}>
                  📧 Email us
                </h3>
                <a
                  href="mailto:maheensajjad64@gmail.com"
                  style={{ color: '#6366f1', textDecoration: 'none' }}
                >
                  maheensajjad64@gmail.com
                </a>
              </div>

              <div style={{ borderTop: '1px solid #eee' }} />

              {/* Location */}
              <div>
                <h3 style={{ marginBottom: 10, fontSize: 16 }}>
                  📍 Location
                </h3>
                <p style={{ color: '#4b5563' }}>
                  FAST NUCES, Milaad Street, Lahore
                </p>
              </div>

              <div style={{ borderTop: '1px solid #eee' }} />

              {/* Social */}
              <div>
                <h3 style={{ marginBottom: 12, fontSize: 16 }}>
                  🌐 Follow us
                </h3>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {['Twitter', 'LinkedIn', 'GitHub', 'Instagram'].map((s) => (
                    <a
                      key={s}
                      href="#"
                      style={{
                        padding: '6px 14px',
                        borderRadius: 20,
                        background: '#f1f5f9',
                        fontSize: 12,
                        textDecoration: 'none',
                        color: '#374151',
                      }}
                    >
                      {s}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ContactPage;