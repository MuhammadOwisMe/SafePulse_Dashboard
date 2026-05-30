import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "settings_title": "Settings",
      "settings_subtitle": "Manage system preferences and configurations",
      "notification_settings": "Notification Settings",
      "emergency_alerts": "Emergency Alerts",
      "email_notifications": "Email Notifications",
      "sms_alerts": "SMS Alerts",
      "security_settings": "Security Settings",
      "two_factor_auth": "Two-Factor Authentication",
      "auto_logout": "Auto Logout (30 min)",
      "change_password": "Change Password",
      "user_permissions": "User Permissions",
      "allow_user_registration": "Allow User Registration",
      "auto_approve_users": "Auto-Approve New Users",
      "evidence_upload": "Evidence Upload by Users",
      "system_settings": "System Settings",
      "language": "Language",
      "timezone": "Timezone",
      "save_changes": "Save Changes",
      "menu_dashboard": "Dashboard",
      "menu_tracking": "Live Tracking",
      "menu_emergencies": "Emergency Alerts",
      "menu_users": "Users",
      "menu_evidence": "Evidence (Audio/Video)",
      "menu_analytics": "Reports & Analytics",
      "menu_settings": "Settings",
      "admin_portal": "Admin Portal",
      "search_placeholder": "Search users, incidents...",
      "logout": "Logout",
      "welcome_back": "Welcome back, Admin. Here's what's happening today."
    }
  },
  ur: {
    translation: {
      "settings_title": "ترتیبات",
      "settings_subtitle": "سسٹم کی ترجیحات اور کنفیگریشنز کا نظم کریں",
      "notification_settings": "اطلاعات کی ترتیبات",
      "emergency_alerts": "ہنگامی الرٹس",
      "email_notifications": "ای میل اطلاعات",
      "sms_alerts": "ایس ایم ایس الرٹس",
      "security_settings": "سیکیورٹی کی ترتیبات",
      "two_factor_auth": "دو قدمی توثیق",
      "auto_logout": "خودکار لاگ آؤٹ (30 منٹ)",
      "change_password": "پاس ورڈ تبدیل کریں",
      "user_permissions": "صارف کی اجازتیں",
      "allow_user_registration": "صارف کی رجسٹریشن کی اجازت دیں",
      "auto_approve_users": "نئے صارفین کی خودکار منظوری",
      "evidence_upload": "صارفین کی طرف سے ثبوت اپ لوڈ",
      "system_settings": "سسٹم کی ترتیبات",
      "language": "زبان",
      "timezone": "ٹائم زون",
      "save_changes": "تبدیلیاں محفوظ کریں",
      "menu_dashboard": "ڈیش بورڈ",
      "menu_tracking": "لائیو ٹریکنگ",
      "menu_emergencies": "ہنگامی الرٹس",
      "menu_users": "صارفین",
      "menu_evidence": "ثبوت (آڈیو/ویڈیو)",
      "menu_analytics": "رپورٹس اور تجزیات",
      "menu_settings": "ترتیبات",
      "admin_portal": "ایڈمن پورٹل",
      "search_placeholder": "صارفین، واقعات تلاش کریں...",
      "logout": "لاگ آؤٹ",
      "welcome_back": "خوش آمدید ایڈمن۔ آج کی صورتحال یہ ہے۔"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
