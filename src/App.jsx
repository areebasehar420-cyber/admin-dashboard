import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  ShoppingBag,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  X,
  ArrowUpRight,
  MoreHorizontal,
  DollarSign,
  Package,
  Activity,
  LogOut,
} from "lucide-react";
import "./App.css";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [notification, setNotification] = useState(false);

  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Users", icon: <Users size={20} /> },
    { name: "Orders", icon: <ShoppingBag size={20} /> },
    { name: "Analytics", icon: <BarChart3 size={20} /> },
    { name: "Settings", icon: <Settings size={20} /> },
  ];

  const stats = [
    {
      title: "Total Revenue",
      value: "$48,920",
      growth: "+18.4%",
      icon: <DollarSign size={24} />,
      className: "purple",
    },
    {
      title: "Total Orders",
      value: "1,429",
      growth: "+12.2%",
      icon: <Package size={24} />,
      className: "blue",
    },
    {
      title: "Active Users",
      value: "8,562",
      growth: "+8.9%",
      icon: <Users size={24} />,
      className: "pink",
    },
    {
      title: "Conversion Rate",
      value: "24.8%",
      growth: "+5.6%",
      icon: <Activity size={24} />,
      className: "orange",
    },
  ];

  const orders = [
    { id: "#ORD-1024", customer: "Sarah Khan", product: "Premium Plan", amount: "$129.00", status: "Completed" },
    { id: "#ORD-1025", customer: "Ali Raza", product: "Dashboard Kit", amount: "$79.00", status: "Pending" },
    { id: "#ORD-1026", customer: "Ayesha Noor", product: "Business Plan", amount: "$249.00", status: "Completed" },
    { id: "#ORD-1027", customer: "Hamza Ahmed", product: "Starter Plan", amount: "$49.00", status: "Cancelled" },
  ];

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? "open" : "closed"}`}>
        <div className="logo-area">
          <div className="logo-box">A</div>
          {sidebarOpen && <h2>Admin Dashboard</h2>}
        </div>

        <nav className="nav-menu">
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${activeMenu === item.name ? "active" : ""}`}
              onClick={() => setActiveMenu(item.name)}
            >
              {item.icon}
              {sidebarOpen && <span>{item.name}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item logout-btn">
            <LogOut size={20} />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Top Navbar */}
        <header className="topbar">
          <div className="topbar-left">
            <button className="menu-btn" onClick={() => setSidebarOpen(!sidebarOpen)}>
              {sidebarOpen ? <X size={23} /> : <Menu size={23} />}
            </button>

            <div>
              <p className="small-heading">Overview</p>
              <h1>{activeMenu}</h1>
            </div>
          </div>

          <div className="topbar-right">
            <div className="search-box">
              <Search size={18} />
              <input type="text" placeholder="Search anything..." />
            </div>

            <button
              className="notification-btn"
              onClick={() => setNotification(!notification)}
            >
              <Bell size={20} />
              <span className="notification-dot"></span>
            </button>

            {notification && (
              <div className="notification-popup">
                <strong>Notifications</strong>
                <p>New order received!</p>
                <p>3 users joined today.</p>
              </div>
            )}

            <div className="profile">
              <div className="profile-image">AS</div>
              <div className="profile-text">
                <strong>Areeba</strong>
                <span>Administrator</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <section className="dashboard-content">
          <div className="welcome-row">
            <div>
              <h2>Welcome back, Areeba 👋</h2>
              <p>Here is what is happening with your business today.</p>
            </div>
            <button className="export-btn">
              Export Report <ArrowUpRight size={18} />
            </button>
          </div>

          {/* Stats */}
          <div className="stats-grid">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.title}>
                <div className={`stat-icon ${stat.className}`}>
                  {stat.icon}
                </div>

                <div className="stat-info">
                  <p>{stat.title}</p>
                  <h3>{stat.value}</h3>
                  <span>{stat.growth} this month</span>
                </div>

                <div className="card-glow"></div>
              </div>
            ))}
          </div>

          {/* Charts Section */}
          <div className="charts-grid">
            <div className="chart-card revenue-card">
              <div className="card-header">
                <div>
                  <p>Performance</p>
                  <h3>Revenue Overview</h3>
                </div>
                <button className="dots-btn">
                  <MoreHorizontal size={22} />
                </button>
              </div>

              <div className="chart-area">
                <div className="chart-lines">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <div className="bars">
                  <div className="bar-group"><div className="bar" style={{ height: "45%" }}></div><p>Jan</p></div>
                  <div className="bar-group"><div className="bar" style={{ height: "62%" }}></div><p>Feb</p></div>
                  <div className="bar-group"><div className="bar" style={{ height: "52%" }}></div><p>Mar</p></div>
                  <div className="bar-group"><div className="bar" style={{ height: "80%" }}></div><p>Apr</p></div>
                  <div className="bar-group"><div className="bar" style={{ height: "67%" }}></div><p>May</p></div>
                  <div className="bar-group"><div className="bar active-bar" style={{ height: "94%" }}></div><p>Jun</p></div>
                  <div className="bar-group"><div className="bar" style={{ height: "76%" }}></div><p>Jul</p></div>
                </div>
              </div>
            </div>

            <div className="chart-card progress-card">
              <div className="card-header">
                <div>
                  <p>Monthly Goal</p>
                  <h3>Target Progress</h3>
                </div>
              </div>

              <div className="circle-progress">
                <div className="inner-circle">
                  <h2>78%</h2>
                  <span>Completed</span>
                </div>
              </div>

              <div className="progress-details">
                <div>
                  <span>Target</span>
                  <strong>$60,000</strong>
                </div>
                <div>
                  <span>Achieved</span>
                  <strong>$48,920</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Orders Table */}
          <div className="orders-card">
            <div className="card-header">
              <div>
                <p>Latest Transactions</p>
                <h3>Recent Orders</h3>
              </div>
              <button className="view-btn">View All</button>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Product</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>{order.customer}</td>
                      <td>{order.product}</td>
                      <td>{order.amount}</td>
                      <td>
                        <span className={`status ${order.status.toLowerCase()}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <button className="dots-btn">
                          <MoreHorizontal size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
