const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');

const db = new Database(path.join(__dirname, 'data.db'));

db.exec(`
    CREATE TABLE IF NOT EXISTS social_links (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        platform TEXT NOT NULL,
        name TEXT NOT NULL,
        url TEXT NOT NULL,
        icon TEXT,
        color TEXT,
        description TEXT,
        sort_order INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT,
        type TEXT NOT NULL,
        content TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS settings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        key TEXT UNIQUE NOT NULL,
        value TEXT
    );

    CREATE TABLE IF NOT EXISTS admins (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS page_visits (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT NOT NULL,
        referrer TEXT,
        source TEXT DEFAULT 'direct',
        medium TEXT DEFAULT 'none',
        page_path TEXT DEFAULT '/',
        page_title TEXT,
        entry_time DATETIME DEFAULT CURRENT_TIMESTAMP,
        exit_time DATETIME,
        duration INTEGER DEFAULT 0,
        ip_address TEXT,
        user_agent TEXT,
        device_type TEXT,
        screen_width INTEGER,
        screen_height INTEGER,
        country TEXT,
        city TEXT,
        form_submitted INTEGER DEFAULT 0,
        form_data TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS traffic_summary (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        date TEXT NOT NULL,
        total_visits INTEGER DEFAULT 0,
        unique_visitors INTEGER DEFAULT 0,
        direct_visits INTEGER DEFAULT 0,
        search_visits INTEGER DEFAULT 0,
        referral_visits INTEGER DEFAULT 0,
        avg_duration REAL DEFAULT 0,
        bounce_rate REAL DEFAULT 0,
        form_submissions INTEGER DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
`);

const adminExists = db.prepare('SELECT COUNT(*) as count FROM admins').get();
if (adminExists.count === 0) {
    const hash = bcrypt.hashSync('admin123', 10);
    db.prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)').run('admin', hash);
}

const defaultLinks = [
    { platform: 'bilibili', name: 'B站', url: 'https://space.bilibili.com/你的B站ID', color: '#00A1D6', description: '视频创作中心', sort_order: 1 },
    { platform: 'douyin', name: '抖音', url: 'https://www.douyin.com/你的抖音号', color: '#FE2C55', description: '短视频内容', sort_order: 2 },
    { platform: 'xiaohongshu', name: '小红书', url: 'https://www.xiaohongshu.com/user/profile/你的小红书ID', color: '#FF2442', description: '图文分享社区', sort_order: 3 },
    { platform: 'wechat', name: '微信公众号', url: '#', color: '#07C160', description: '每日干货推送', sort_order: 4 },
    { platform: 'video', name: '微信视频号', url: '#', color: '#07C160', description: '视频内容矩阵', sort_order: 5 },
    { platform: 'github', name: 'GitHub', url: 'https://github.com/你的GitHub用户名', color: '#ffffff', description: '开源项目分享', sort_order: 6 }
];

const linkCount = db.prepare('SELECT COUNT(*) as count FROM social_links').get();
if (linkCount.count === 0) {
    const insert = db.prepare('INSERT INTO social_links (platform, name, url, color, description, sort_order) VALUES (?, ?, ?, ?, ?, ?)');
    defaultLinks.forEach(link => {
        insert.run(link.platform, link.name, link.url, link.color, link.description, link.sort_order);
    });
}

const defaultSettings = [
    { key: 'site_name', value: '木子A研究所' },
    { key: 'site_slogan', value: '帮助大家用AI创造自己喜欢的事业' },
    { key: 'contact_email', value: 'contact@muzia.com' }
];

const settingsCount = db.prepare('SELECT COUNT(*) as count FROM settings').get();
if (settingsCount.count === 0) {
    const insert = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
    defaultSettings.forEach(setting => {
        insert.run(setting.key, setting.value);
    });
}

module.exports = db;
