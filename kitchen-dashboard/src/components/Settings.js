import React, { useState } from "react";
import "./Settings.css";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("general");

  const [general, setGeneral] = useState({
    siteName: "Kitchen Dashboard",
    adminEmail: "admin@example.com",
    language: "English",
  });

  const [preferences, setPreferences] = useState({
    notifications: true,
    theme: "light",
    dateFormat: "DD/MM/YYYY",
  });

  const [system, setSystem] = useState({
    timezone: "GMT+5:30",
    backup: true,
    logging: true,
  });

  const handleChange = (e, section) => {
    const { name, type, value, checked } = e.target;
    const val = type === "checkbox" ? checked : value;

    if (section === "general") setGeneral({ ...general, [name]: val });
    if (section === "preferences") setPreferences({ ...preferences, [name]: val });
    if (section === "system") setSystem({ ...system, [name]: val });
  };

  const saveSettings = () => {
    console.log({ general, preferences, system });
    alert("Settings saved successfully!");
  };

  return (
    <div className="settings-container">
      <h2>Settings</h2>

      <div className="tabs">
        <button className={`tab-button ${activeTab==="general" ? "active":""}`} onClick={() => setActiveTab("general")}>General</button>
        <button className={`tab-button ${activeTab==="preferences" ? "active":""}`} onClick={() => setActiveTab("preferences")}>Preferences</button>
        <button className={`tab-button ${activeTab==="system" ? "active":""}`} onClick={() => setActiveTab("system")}>System</button>
      </div>

      <div className="settings-card">
        {activeTab === "general" && (
          <>
            <h3>General Settings</h3>
            <label>Site Name:</label>
            <input type="text" name="siteName" value={general.siteName} onChange={(e)=>handleChange(e,"general")} />

            <label>Admin Email:</label>
            <input type="email" name="adminEmail" value={general.adminEmail} onChange={(e)=>handleChange(e,"general")} />

            <label>Language:</label>
            <select name="language" value={general.language} onChange={(e)=>handleChange(e,"general")}>
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
          </>
        )}

        {activeTab === "preferences" && (
          <>
            <h3>User Preferences</h3>
            <label>
              <input type="checkbox" name="notifications" checked={preferences.notifications} onChange={(e)=>handleChange(e,"preferences")} /> Enable Notifications
            </label>
            <label>Theme:</label>
            <select name="theme" value={preferences.theme} onChange={(e)=>handleChange(e,"preferences")}>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
            <label>Date Format:</label>
            <select name="dateFormat" value={preferences.dateFormat} onChange={(e)=>handleChange(e,"preferences")}>
              <option value="DD/MM/YYYY">DD/MM/YYYY</option>
              <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            </select>
          </>
        )}

        {activeTab === "system" && (
          <>
            <h3>System Settings</h3>
            <label>Timezone:</label>
            <select name="timezone" value={system.timezone} onChange={(e)=>handleChange(e,"system")}>
              <option value="GMT+0">GMT+0</option>
              <option value="GMT+5:30">GMT+5:30</option>
              <option value="GMT+1">GMT+1</option>
            </select>
            <label>
              <input type="checkbox" name="backup" checked={system.backup} onChange={(e)=>handleChange(e,"system")} /> Enable Automatic Backup
            </label>
            <label>
              <input type="checkbox" name="logging" checked={system.logging} onChange={(e)=>handleChange(e,"system")} /> Enable Logging
            </label>
          </>
        )}

        <button className="save-button" onClick={saveSettings}>Save Settings</button>
      </div>
    </div>
  );
};

export default Settings;
