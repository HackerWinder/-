const mysql = require('mysql2/promise');

// MySQL连接配置
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '', // 空密码，或者使用正确的密码
  database: 'aisaler_db',
  port: 3306,
  // 连接池配置
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  // 字符集设置
  charset: 'utf8mb4'
};

// 创建连接池
const pool = mysql.createPool(dbConfig);

// 测试数据库连接
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ MySQL 数据库连接成功');
    
    // 测试查询
    const [rows] = await connection.execute('SELECT 1 as test');
    console.log('✅ MySQL 查询测试成功:', rows[0]);
    
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ MySQL 连接失败:', error.message);
    return false;
  }
}

// 执行查询的通用函数
async function executeQuery(sql, params = []) {
  try {
    const [rows] = await pool.execute(sql, params);
    return { success: true, data: rows };
  } catch (error) {
    console.error('❌ 查询执行失败:', error.message);
    return { success: false, error: error.message };
  }
}

// 初始化数据库表
async function initDatabase() {
  try {
    // 创建聊天日志表
    const createChatLogTable = `
      CREATE TABLE IF NOT EXISTS chat_logs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id VARCHAR(100) NOT NULL,
        user_message TEXT NOT NULL,
        ai_response TEXT NOT NULL,
        session_id VARCHAR(100),
        dify_status ENUM('success', 'failed', 'error', 'timeout') DEFAULT 'success',
        dify_error TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_user_id (user_id),
        INDEX idx_created_at (created_at),
        INDEX idx_dify_status (dify_status)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `;
    
    await executeQuery(createChatLogTable);
    console.log('✅ 聊天日志表初始化完成');
    
    // 创建用户会话表
    const createSessionTable = `
      CREATE TABLE IF NOT EXISTS user_sessions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id VARCHAR(100) NOT NULL UNIQUE,
        session_data JSON,
        last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_user_id (user_id),
        INDEX idx_last_activity (last_activity)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `;
    
    await executeQuery(createSessionTable);
    console.log('✅ 用户会话表初始化完成');
    
    return true;
  } catch (error) {
    console.error('❌ 数据库初始化失败:', error.message);
    return false;
  }
}

// 关闭连接池
async function closePool() {
  try {
    if (pool && pool.end) {
      await pool.end();
      console.log('🔌 MySQL 连接池已关闭');
    }
  } catch (error) {
    console.error('❌ 关闭连接池失败:', error.message);
  }
}

// 监听进程退出事件
process.on('SIGINT', async () => {
  console.log('\n🔄 正在关闭MySQL连接池...');
  await closePool();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🔄 正在关闭MySQL连接池...');
  await closePool();
  process.exit(0);
});

module.exports = {
  pool,
  testConnection,
  executeQuery,
  initDatabase,
  closePool
}; 