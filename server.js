const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.get('/api/social-links', (req, res) => {
    try {
        const links = db.prepare('SELECT * FROM social_links ORDER BY sort_order ASC').all();
        const iconMap = {
            bilibili: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36a1.534 1.534 0 0 1-.446 1.146c-.277.277-.637.426-1.08.446-.72.033-1.253-.2-1.6-.7l-2.133-2.78a.923.923 0 0 0-.32-.28.923.923 0 0 0-.386-.093c-.16 0-.306.026-.44.08l-.52.186c-.227.114-.38.247-.46.4a.968.968 0 0 0-.14.426v5.32a1.425 1.425 0 0 1-.44 1.066 1.55 1.55 0 0 1-1.08.426c-.44 0-.8-.146-1.08-.44a1.42 1.42 0 0 1-.44-1.053v-5.32c0-.374-.046-.647-.14-.82-.094-.174-.226-.307-.4-.4-.16-.094-.334-.16-.52-.2l-.6-.16a.958.958 0 0 0-.373-.026c-.16.026-.294.093-.4.2l-2.04 2.066c-.4.427-.94.646-1.626.654h-.12a1.55 1.55 0 0 1-1.08-.426 1.425 1.425 0 0 1-.44-1.066v-7.36c.04-1.511.56-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.174-1.12a1.708 1.708 0 0 1-.506-1.28c0-.213.04-.426.12-.64.08-.213.2-.406.36-.573.16-.174.34-.3.54-.387.2-.086.42-.13.66-.13.24 0 .46.044.66.13.2.087.38.213.54.387.16.167.28.36.36.573.08.214.12.427.12.64 0 .48-.17.887-.506 1.226L17.813 4.653z"/></svg>',
            douyin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
            xiaohongshu: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.225 2.165c-3.66 0-6.735 2.832-6.735 6.532 0 2.25.108 3.306.21 4.164.69 5.574 5.085 6.75 6.526 6.75 3.66 0 6.735-2.832 6.735-6.532 0-2.25-.108-3.306-.21-4.164-.69-5.574-5.085-6.75-6.526-6.75zm-3.903 6.75c0-2.151 1.808-3.903 4.032-3.903 2.224 0 4.032 1.752 4.032 3.903 0 2.133-1.773 3.885-3.994 3.885-2.26 0-4.07-1.752-4.07-3.885z"/></svg>',
            wechat: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-5.385.818-7.867 2.16-7.867 3.352 0 1.119 1.116 2.004 3.002 2.004 5.297 0 7.447-5.947 11.163-5.947.513 0 1.002.375 1.002.922 0 .547-.488.922-1.002.922-3.814 0-5.486 5.103-9.57 5.103-1.37 0-2.73-.41-2.73-1.554 0-1.342 1.172-2.19 5.486-2.744l1.862-.22-.54-1.575a.59.59 0 0 1-.024-.232C4.766 12.977 4 11.32 4 9.53c0-3.32 2.757-5.777 6.262-6.337a10.585 10.585 0 0 1-.703-.066l-.48.03.03-.48a5.4 5.4 0 0 1-.89-.05c-1.528-.24-2.37-.95-2.37-1.99 0-1.07.927-1.91 2.417-2.24 1.72-.39 4.38-.39 6.1 0 1.49.33 2.42 1.17 2.42 2.24 0 1.04-.84 1.75-2.37 1.99-.26.05-.57.07-.89.05l.03.48-.48-.03c-.22.02-.45.04-.7.066z"/></svg>',
            video: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
            github: '<svg viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>'
        };

        const result = links.map(link => ({
            ...link,
            icon: iconMap[link.platform] || ''
        }));

        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/social-links', (req, res) => {
    try {
        const { platform, name, url, color, description, icon, sort_order } = req.body;
        const stmt = db.prepare('INSERT INTO social_links (platform, name, url, color, description, icon, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)');
        const result = stmt.run(platform, name, url, color, description, icon || '', sort_order || 0);
        res.json({ id: result.lastInsertRowid, platform, name, url, color, description, icon, sort_order: sort_order || 0 });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/social-links/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { platform, name, url, color, description, icon, sort_order } = req.body;
        const stmt = db.prepare('UPDATE social_links SET platform = ?, name = ?, url = ?, color = ?, description = ?, icon = ?, sort_order = ? WHERE id = ?');
        stmt.run(platform, name, url, color, description, icon || '', sort_order || 0, id);
        res.json({ id, platform, name, url, color, description, icon, sort_order: sort_order || 0 });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/social-links/:id', (req, res) => {
    try {
        const { id } = req.params;
        db.prepare('DELETE FROM social_links WHERE id = ?').run(id);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/messages', (req, res) => {
    try {
        const { session_id, limit = 100 } = req.query;
        let query = 'SELECT * FROM messages';
        const params = [];
        if (session_id) {
            query += ' WHERE session_id = ?';
            params.push(session_id);
        }
        query += ' ORDER BY created_at DESC LIMIT ?';
        params.push(parseInt(limit));
        const messages = db.prepare(query).all(...params);
        res.json(messages.reverse());
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/messages', (req, res) => {
    try {
        const { session_id, type, content } = req.body;
        const stmt = db.prepare('INSERT INTO messages (session_id, type, content) VALUES (?, ?, ?)');
        const result = stmt.run(session_id || 'anonymous', type, content);
        res.json({ id: result.lastInsertRowid, session_id: session_id || 'anonymous', type, content });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/settings', (req, res) => {
    try {
        const settings = db.prepare('SELECT * FROM settings').all();
        const result = {};
        settings.forEach(s => { result[s.key] = s.value; });
        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/settings', (req, res) => {
    try {
        const settings = req.body;
        const stmt = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
        Object.entries(settings).forEach(([key, value]) => {
            stmt.run(key, value);
        });
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/admin/login', (req, res) => {
    try {
        const { username, password } = req.body;
        const admin = db.prepare('SELECT * FROM admins WHERE username = ?').get(username);
        if (!admin) {
            return res.status(401).json({ error: '用户名或密码错误' });
        }
        const valid = require('bcryptjs').compareSync(password, admin.password_hash);
        if (!valid) {
            return res.status(401).json({ error: '用户名或密码错误' });
        }
        res.json({ success: true, username: admin.username });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/admin/stats', (req, res) => {
    try {
        const linkCount = db.prepare('SELECT COUNT(*) as count FROM social_links').get();
        const messageCount = db.prepare('SELECT COUNT(*) as count FROM messages').get();
        const userMessageCount = db.prepare('SELECT COUNT(*) as count FROM messages WHERE type = ?').get('user');
        const visitCount = db.prepare('SELECT COUNT(*) as count FROM page_visits').get();
        const uniqueVisitors = db.prepare('SELECT COUNT(DISTINCT session_id) as count FROM page_visits').get();
        const todayVisits = db.prepare("SELECT COUNT(*) as count FROM page_visits WHERE DATE(entry_time) = DATE('now')").get();
        res.json({
            socialLinks: linkCount.count,
            totalMessages: messageCount.count,
            userMessages: userMessageCount.count,
            totalVisits: visitCount.count,
            uniqueVisitors: uniqueVisitors.count,
            todayVisits: todayVisits.count
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/track-visit', (req, res) => {
    try {
        const { session_id, referrer, source, medium, page_path, page_title, ip_address, user_agent, device_type, screen_width, screen_height } = req.body;
        
        let trafficSource = 'direct';
        let trafficMedium = 'none';
        
        if (referrer) {
            if (referrer.includes('google') || referrer.includes('baidu') || referrer.includes('bing')) {
                trafficSource = 'search';
                trafficMedium = 'organic';
            } else if (referrer.includes('bilibili') || referrer.includes('douyin') || referrer.includes('xiaohongshu') || referrer.includes('weixin')) {
                trafficSource = 'referral';
                trafficMedium = 'social';
            } else if (referrer !== '') {
                trafficSource = 'referral';
                trafficMedium = 'referral';
            }
        }
        
        if (source) trafficSource = source;
        if (medium) trafficMedium = medium;

        const stmt = db.prepare(`
            INSERT INTO page_visits (session_id, referrer, source, medium, page_path, page_title, ip_address, user_agent, device_type, screen_width, screen_height)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);
        
        const result = stmt.run(session_id, referrer || '', trafficSource, trafficMedium, page_path || '/', page_title || '', ip_address || '', user_agent || '', device_type || '', screen_width || 0, screen_height || 0);
        res.json({ success: true, visit_id: result.lastInsertRowid });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/track-exit', (req, res) => {
    try {
        const { session_id, duration } = req.body;
        const stmt = db.prepare('UPDATE page_visits SET exit_time = CURRENT_TIMESTAMP, duration = ? WHERE session_id = ? AND exit_time IS NULL ORDER BY entry_time DESC LIMIT 1');
        stmt.run(duration, session_id);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/track-form', (req, res) => {
    try {
        const { session_id, form_data } = req.body;
        const stmt = db.prepare('UPDATE page_visits SET form_submitted = 1, form_data = ? WHERE session_id = ? AND exit_time IS NULL ORDER BY entry_time DESC LIMIT 1');
        stmt.run(JSON.stringify(form_data), session_id);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/traffic-summary', (req, res) => {
    try {
        const { days = 7 } = req.query;
        const query = `
            SELECT 
                DATE(entry_time) as date,
                COUNT(*) as total_visits,
                COUNT(DISTINCT session_id) as unique_visitors,
                SUM(CASE WHEN source = 'direct' THEN 1 ELSE 0 END) as direct_visits,
                SUM(CASE WHEN source = 'search' THEN 1 ELSE 0 END) as search_visits,
                SUM(CASE WHEN source = 'referral' THEN 1 ELSE 0 END) as referral_visits,
                AVG(duration) as avg_duration,
                SUM(CASE WHEN form_submitted = 1 THEN 1 ELSE 0 END) as form_submissions
            FROM page_visits
            WHERE entry_time >= DATE('now', '-' || ? || ' days')
            GROUP BY DATE(entry_time)
            ORDER BY date DESC
        `;
        const summary = db.prepare(query).all(days);
        res.json(summary);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/traffic-source', (req, res) => {
    try {
        const query = `
            SELECT 
                source,
                medium,
                COUNT(*) as visits,
                COUNT(DISTINCT session_id) as unique_visitors,
                AVG(duration) as avg_duration,
                SUM(CASE WHEN form_submitted = 1 THEN 1 ELSE 0 END) as form_submissions
            FROM page_visits
            GROUP BY source, medium
            ORDER BY visits DESC
        `;
        const sources = db.prepare(query).all();
        res.json(sources);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/traffic-pages', (req, res) => {
    try {
        const query = `
            SELECT 
                page_path,
                COUNT(*) as visits,
                COUNT(DISTINCT session_id) as unique_visitors,
                AVG(duration) as avg_duration,
                SUM(CASE WHEN form_submitted = 1 THEN 1 ELSE 0 END) as form_submissions
            FROM page_visits
            GROUP BY page_path
            ORDER BY visits DESC
        `;
        const pages = db.prepare(query).all();
        res.json(pages);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/visit-list', (req, res) => {
    try {
        const { limit = 50 } = req.query;
        const query = `
            SELECT * FROM page_visits 
            ORDER BY entry_time DESC 
            LIMIT ?
        `;
        const visits = db.prepare(query).all(limit);
        res.json(visits);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/admin.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin.html'));
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`服务器运行在 http://localhost:${PORT}`);
    console.log(`后台管理: http://localhost:${PORT}/admin.html`);
});
