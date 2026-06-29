import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  // AuthContext se user ka data aur logout function nikalna
  const { user, logout } = useContext(AuthContext);

  return (
    <div style={styles.dashboardContainer}>
      {/* 1. Sidebar Navigation */}
      <aside style={styles.sidebar}>
        <h2 style={styles.logo}>JobPortal</h2>
        <nav style={styles.navMenu}>
          <a href="#profile" style={styles.navItem}>👤 My Profile</a>
          {user?.role === 'recruiter' ? (
            <>
              <a href="#post-job" style={styles.navItem}>➕ Post a Job</a>
              <a href="#manage-jobs" style={styles.navItem}>📋 Manage Jobs</a>
            </>
          ) : (
            <>
              <a href="#find-jobs" style={styles.navItem}>🔍 Search Jobs</a>
              <a href="#applications" style={styles.navItem}>📄 Applied Jobs</a>
            </>
          )}
        </nav>
        <button onClick={logout} style={styles.logoutBtn}>🚪 Logout</button>
      </aside>

      {/* 2. Main Content Area */}
      <main style={styles.mainContent}>
        {/* Top Header */}
        <header style={styles.header}>
          <h1>Dashboard</h1>
          <div style={styles.userInfo}>
            <span style={styles.roleBadge}>
              {user?.role === 'recruiter' ? '💼 Recruiter Account' : '🎓 Job Seeker'}
            </span>
            <strong>{user?.name}</strong>
          </div>
        </header>

        {/* Welcome Section */}
        <section style={styles.welcomeCard}>
          <h2>Welcome back, {user?.name}! 👋</h2>
          <p>Email: {user?.email}</p>
          <p>Yahan se aap apne portal ki saari activities ko manage kar sakte hain.</p>
        </section>

        {/* 3. Dynamic Panels Based on Role */}
        <section style={styles.gridContainer}>
          {user?.role === 'recruiter' ? (
            /* Recruiter Dashboard View */
            <>
              <div style={styles.statCard}>
                <h3>Total Jobs Posted</h3>
                <p style={styles.statNumber}>0</p>
              </div>
              <div style={styles.statCard}>
                <h3>Total Applications Received</h3>
                <p style={styles.statNumber}>0</p>
              </div>
              <div style={styles.actionCard}>
                <h3>Quick Action</h3>
                <button style={styles.primaryBtn}>Create New Job Listing</button>
              </div>
            </>
          ) : (
            /* Job Seeker Dashboard View */
            <>
              <div style={styles.statCard}>
                <h3>Applied Jobs</h3>
                <p style={styles.statNumber}>0</p>
              </div>
              <div style={styles.statCard}>
                <h3>Interview Calls</h3>
                <p style={styles.statNumber}>0</p>
              </div>
              <div style={styles.actionCard}>
                <h3>Quick Action</h3>
                <button style={styles.primaryBtn}>Explore Live Jobs</button>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
};

// Professional Dashboard Inline Styles
const styles = {
  dashboardContainer: {
    display: 'flex',
    height: '100vh',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f8f9fa',
  },
  sidebar: {
    width: '260px',
    backgroundColor: '#1e293b',
    color: '#fff',
    display: 'flex',
    flexDirection: 'column',
    padding: '20px',
    justifyContent: 'space-between',
  },
  logo: {
    fontSize: '24px',
    textAlign: 'center',
    marginBottom: '30px',
    color: '#38bdf8',
  },
  navMenu: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    flexGrow: 1,
  },
  navItem: {
    color: '#cbd5e1',
    textDecoration: 'none',
    padding: '12px 15px',
    borderRadius: '6px',
    transition: '0.3s',
    fontSize: '16px',
  },
  logoutBtn: {
    padding: '12px',
    backgroundColor: '#ef4444',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  },
  mainContent: {
    flexGrow: 1,
    padding: '30px',
    overflowY: 'auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '2px solid #e2e8f0',
    paddingBottom: '15px',
    marginBottom: '25px',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  roleBadge: {
    backgroundColor: '#e2e8f0',
    color: '#334155',
    padding: '5px 12px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: 'bold',
  },
  welcomeCard: {
    backgroundColor: '#fff',
    padding: '25px',
    borderRadius: '10px',
    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
    marginBottom: '25px',
  },
  gridContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
  },
  statCard: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    borderLeft: '5px solid #3b82f6',
  },
  statNumber: {
    fontSize: '32px',
    fontWeight: 'bold',
    margin: '10px 0 0 0',
    color: '#1e293b',
  },
  actionCard: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryBtn: {
    marginTop: '10px',
    padding: '10px 20px',
    backgroundColor: '#10b981',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
  }
};

export default Dashboard;