// Sensor Calibration Management

let sensors = [];

// Load sensors from localStorage
function loadSensors() {
    const allSensors = JSON.parse(localStorage.getItem('userSensors') || '[]');
    const currentUser = getCurrentUser();
    
    // Filter sensors to only show the logged-in user's sensors
    if (currentUser) {
        sensors = allSensors.filter(sensor => {
            return sensor.username === currentUser.username;
        });
    } else {
        sensors = [];
    }
    
    renderSensors();
}

// Render sensors to the grid
function renderSensors() {
    const grid = document.getElementById('sensorsGrid');
    if (!grid) return;
    
    if (sensors.length === 0) {
        grid.innerHTML = `
            <div class="no-sensors">
                <p>No sensors configured. Click "Add Sensor" to get started.</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = sensors.map(sensor => {
        // Calculate days since calibration
        let calibrationInfo = 'Never calibrated';
        let daysSinceCal = null;
        if (sensor.calibrationDate) {
            const calDate = new Date(sensor.calibrationDate);
            const now = new Date();
            daysSinceCal = Math.floor((now - calDate) / (1000 * 60 * 60 * 24));
            if (daysSinceCal === 0) {
                calibrationInfo = 'Calibrated today';
            } else if (daysSinceCal === 1) {
                calibrationInfo = 'Calibrated yesterday';
            } else if (daysSinceCal < 30) {
                calibrationInfo = `Calibrated ${daysSinceCal} days ago`;
            } else {
                calibrationInfo = `Calibrated ${calDate.toLocaleDateString()}`;
            }
        }
        
        // Calculate days since creation
        let createdInfo = '';
        if (sensor.createdAt) {
            const createdDate = new Date(sensor.createdAt);
            const now = new Date();
            const daysSinceCreated = Math.floor((now - createdDate) / (1000 * 60 * 60 * 24));
            if (daysSinceCreated === 0) {
                createdInfo = 'Added today';
            } else if (daysSinceCreated === 1) {
                createdInfo = 'Added yesterday';
            } else if (daysSinceCreated < 30) {
                createdInfo = `Added ${daysSinceCreated} days ago`;
            } else {
                createdInfo = `Added ${createdDate.toLocaleDateString()}`;
            }
        }
        
        return `
        <div class="sensor-card">
            <div class="sensor-card-header">
                <div>
                    <h3>${sensor.name}</h3>
                    <p class="sensor-type">${getSensorTypeLabel(sensor.type)}</p>
                </div>
                <span class="sensor-status-badge status-${getDisplayStatus(sensor)}">${getDisplayStatus(sensor)}</span>
            </div>
            <div class="sensor-card-body">
                <div class="sensor-info-item">
                    <span class="info-label">
                        <svg class="info-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" stroke-width="2"/>
                            <circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        Location:
                    </span>
                    <span class="info-value">${sensor.location || 'Not specified'}</span>
                </div>
                <div class="sensor-info-item">
                    <span class="info-label">
                        <svg class="info-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <rect x="4" y="2" width="6" height="6" rx="0.5" stroke="currentColor" stroke-width="2"/>
                            <path d="M7 8L7 20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M5 4L9 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                        Last Calibration:
                    </span>
                    <span class="info-value">${calibrationInfo}</span>
                </div>
                <div class="sensor-info-item">
                    <span class="info-label">
                        <svg class="info-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" stroke="currentColor" stroke-width="2"/>
                            <path d="M12 6V12L16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                        Added:
                    </span>
                    <span class="info-value">${createdInfo || 'Unknown'}</span>
                </div>
                ${sensor.calibrationNotes ? `
                    <div class="sensor-notes">
                        <span class="info-label">
                            <svg class="info-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14 2H6C5.44772 2 5 2.44772 5 3V21C5 21.5523 5.44772 22 6 22H18C18.5523 22 19 21.5523 19 21V8L14 2Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M14 2V8H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            Notes:
                        </span>
                        <p>${sensor.calibrationNotes}</p>
                    </div>
                ` : '<div class="sensor-notes-placeholder"></div>'}
            </div>
            <div class="sensor-card-actions">
                <button class="btn-secondary" onclick="editSensor(${sensor.id})">
                    <svg class="btn-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V20C2 20.5304 2.21071 21.0391 2.58579 21.4142C2.96086 21.7893 3.46957 22 4 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V13" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M18.5 2.5C18.8978 2.10218 19.4374 1.87868 20 1.87868C20.5626 1.87868 21.1022 2.10218 21.5 2.5C21.8978 2.89782 22.1213 3.43739 22.1213 4C22.1213 4.56261 21.8978 5.10218 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    Edit
                </button>
                <button class="btn-primary" onclick="calibrateSensor(${sensor.id})">
                    <svg class="btn-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect x="4" y="2" width="6" height="6" rx="0.5" stroke="currentColor" stroke-width="2"/>
                        <path d="M7 8L7 20" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M5 4L9 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                    Calibrate
                </button>
            </div>
        </div>
    `;
    }).join('');
}

// Get display status for sensor (respects global toggle)
function getDisplayStatus(sensor) {
    const sensorsStatus = localStorage.getItem('sensorsStatus') !== 'false';
    if (!sensorsStatus) {
        // Global toggle is off, show offline regardless of individual status
        return 'offline';
    }
    // Global toggle is on, use individual sensor status
    return sensor.status || 'online';
}

function getSensorTypeLabel(type) {
    const labels = {
        'camera': 'Camera Sensor',
        'measurement': 'Size Measurement Sensor',
        'temperature': 'Temperature Sensor',
        'motion': 'Motion Sensor',
        'pressure': 'Pressure Sensor'
    };
    return labels[type] || type;
}

// Open add sensor modal
function openAddSensorModal() {
    document.getElementById('sensorModalTitle').textContent = 'Add New Sensor';
    document.getElementById('sensorForm').reset();
    document.getElementById('sensorId').value = '';
    
    // Hide status toggle for adding new sensor
    document.getElementById('sensorStatusGroup').style.display = 'none';
    
    // Hide delete button for adding new sensor
    document.getElementById('deleteSensorGroup').style.display = 'none';
    window.currentEditingSensorId = null;
    
    document.getElementById('sensorModal').style.display = 'block';
}

// Delete sensor from modal
function deleteSensorFromModal() {
    if (!window.currentEditingSensorId) return;
    if (!confirm('Are you sure you want to delete this sensor?')) return;
    
    sensors = sensors.filter(s => s.id !== window.currentEditingSensorId);
    localStorage.setItem('userSensors', JSON.stringify(sensors));
    renderSensors();
    closeSensorModal();
    
    // Trigger update in monitoring page
    window.dispatchEvent(new CustomEvent('sensorsUpdated'));
    if (typeof loadSensorData === 'function') {
        loadSensorData();
    }
}

// Close sensor modal
function closeSensorModal() {
    document.getElementById('sensorModal').style.display = 'none';
}

// Edit sensor
function editSensor(id) {
    const sensor = sensors.find(s => s.id === id);
    if (!sensor) return;
    
    document.getElementById('sensorModalTitle').textContent = 'Edit Sensor';
    document.getElementById('sensorId').value = sensor.id;
    document.getElementById('sensorName').value = sensor.name;
    document.getElementById('sensorType').value = sensor.type;
    document.getElementById('sensorLocation').value = sensor.location || '';
    document.getElementById('calibrationDate').value = sensor.calibrationDate || '';
    document.getElementById('calibrationNotes').value = sensor.calibrationNotes || '';
    
    // Show status toggle for editing
    const statusGroup = document.getElementById('sensorStatusGroup');
    const statusCheckbox = document.getElementById('sensorStatus');
    const statusLabel = document.getElementById('sensorStatusLabel');
    
    statusGroup.style.display = 'block';
    statusCheckbox.checked = (sensor.status === 'online');
    statusLabel.textContent = sensor.status === 'online' ? 'Online' : 'Offline';
    
    // Update label when toggle changes
    statusCheckbox.onchange = function() {
        statusLabel.textContent = this.checked ? 'Online' : 'Offline';
    };
    
    // Show delete button for editing
    document.getElementById('deleteSensorGroup').style.display = 'block';
    window.currentEditingSensorId = id;
    
    document.getElementById('sensorModal').style.display = 'block';
}

// Save sensor
function saveSensor() {
    const id = document.getElementById('sensorId').value;
    const name = document.getElementById('sensorName').value;
    const type = document.getElementById('sensorType').value;
    const location = document.getElementById('sensorLocation').value;
    const calibrationDate = document.getElementById('calibrationDate').value;
    const calibrationNotes = document.getElementById('calibrationNotes').value.trim();
    
    // Validate required fields
    if (!name || !type) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Require notes when adding a new sensor (not when editing)
    if (!id && !calibrationNotes) {
        alert('Calibration notes are required when adding a new sensor.');
        document.getElementById('calibrationNotes').focus();
        return;
    }
    
    if (id) {
        // Edit existing sensor
        const index = sensors.findIndex(s => s.id === parseInt(id));
        if (index !== -1) {
            const statusCheckbox = document.getElementById('sensorStatus');
            const newStatus = statusCheckbox.checked ? 'online' : 'offline';
            const oldStatus = sensors[index].status;
            
            // Preserve username when editing (or set if missing)
            const currentUser = getCurrentUser();
            sensors[index] = {
                ...sensors[index],
                name,
                type,
                location,
                calibrationDate,
                calibrationNotes,
                status: newStatus,
                username: sensors[index].username || (currentUser ? currentUser.username : 'unknown')
            };
            
            // Add system event if status changed - user-specific
            if (oldStatus !== newStatus) {
                const allEvents = JSON.parse(localStorage.getItem('systemEvents') || '[]');
                const statusText = newStatus === 'online' ? 'turned on' : 'turned off';
                const eventType = newStatus === 'online' ? 'success' : 'warning';
                const newEvent = {
                    time: 'Just now',
                    message: `Sensor "${name}" has been ${statusText}`,
                    type: eventType,
                    timestamp: new Date().toISOString(),
                    username: currentUser ? currentUser.username : 'unknown'
                };
                allEvents.unshift(newEvent);
                // Keep only last 50 events per user
                const userEvents = allEvents.filter(e => e.username === (currentUser ? currentUser.username : 'unknown'));
                if (userEvents.length > 50) {
                    const toRemove = userEvents.slice(50);
                    toRemove.forEach(event => {
                        const index = allEvents.findIndex(e => e.timestamp === event.timestamp && e.username === event.username);
                        if (index !== -1) allEvents.splice(index, 1);
                    });
                }
                localStorage.setItem('systemEvents', JSON.stringify(allEvents));
            }
        }
    } else {
        // Add new sensor
        const currentUser = getCurrentUser();
        const newSensor = {
            id: Date.now(),
            name,
            type,
            location,
            calibrationDate,
            calibrationNotes,
            status: 'online',
            createdAt: new Date().toISOString(),
            username: currentUser ? currentUser.username : 'unknown'
        };
        sensors.push(newSensor);
        
        // Add system event for new sensor (always online) - user-specific
        const allEvents = JSON.parse(localStorage.getItem('systemEvents') || '[]');
        const newEvent = {
            time: 'Just now',
            message: `Sensor "${name}" has been added and turned on`,
            type: 'success',
            timestamp: new Date().toISOString(),
            username: currentUser ? currentUser.username : 'unknown'
        };
        allEvents.unshift(newEvent);
        // Keep only last 50 events per user
        const userEvents = allEvents.filter(e => e.username === (currentUser ? currentUser.username : 'unknown'));
        if (userEvents.length > 50) {
            // Remove oldest events for this user
            const toRemove = userEvents.slice(50);
            toRemove.forEach(event => {
                const index = allEvents.findIndex(e => e.timestamp === event.timestamp && e.username === event.username);
                if (index !== -1) allEvents.splice(index, 1);
            });
        }
        localStorage.setItem('systemEvents', JSON.stringify(allEvents));
    }
    
    // Save all sensors (including other users') back to localStorage
    const allSensors = JSON.parse(localStorage.getItem('userSensors') || '[]');
    const currentUser = getCurrentUser();
    
    if (id) {
        // Editing existing sensor - update in allSensors
        const sensorId = parseInt(id);
        const sensorIndex = allSensors.findIndex(s => s.id === sensorId);
        if (sensorIndex !== -1) {
            // Update the sensor in allSensors array
            allSensors[sensorIndex] = sensors.find(s => s.id === sensorId);
        }
    } else {
        // Adding new sensor - add to allSensors
        if (currentUser && sensors.length > 0) {
            const newSensor = sensors[sensors.length - 1];
            allSensors.push(newSensor);
        }
    }
    
    localStorage.setItem('userSensors', JSON.stringify(allSensors));
    renderSensors();
    closeSensorModal();
    
    // Trigger update in monitoring page if it's open (using window events)
    window.dispatchEvent(new CustomEvent('sensorsUpdated'));
    window.dispatchEvent(new CustomEvent('systemEventsUpdated'));
    
    // Also update chart data if monitoring page functions are available
    if (typeof loadSensorData === 'function') {
        loadSensorData();
    }
}

// Calibrate sensor
function calibrateSensor(id) {
    const sensor = sensors.find(s => s.id === id);
    if (!sensor) return;
    
    const today = new Date().toISOString().split('T')[0];
    sensor.calibrationDate = today;
    sensor.status = 'online';
    
    // Update in all sensors array
    const allSensors = JSON.parse(localStorage.getItem('userSensors') || '[]');
    const sensorIndex = allSensors.findIndex(s => s.id === id);
    if (sensorIndex !== -1) {
        allSensors[sensorIndex] = sensor;
    }
    localStorage.setItem('userSensors', JSON.stringify(allSensors));
    
    // Reload sensors to get updated list
    loadSensors();
    
    // Add calibration event to system events - user-specific
    const currentUser = getCurrentUser();
    const allEvents = JSON.parse(localStorage.getItem('systemEvents') || '[]');
    const newEvent = {
        time: 'Just now',
        message: `Sensor "${sensor.name}" has been calibrated successfully`,
        type: 'success',
        timestamp: new Date().toISOString(),
        username: currentUser ? currentUser.username : 'unknown'
    };
    allEvents.unshift(newEvent);
    // Keep only last 50 events per user
    const userEvents = allEvents.filter(e => e.username === (currentUser ? currentUser.username : 'unknown'));
    if (userEvents.length > 50) {
        const toRemove = userEvents.slice(50);
        toRemove.forEach(event => {
            const index = allEvents.findIndex(e => e.timestamp === event.timestamp && e.username === event.username);
            if (index !== -1) allEvents.splice(index, 1);
        });
    }
    localStorage.setItem('systemEvents', JSON.stringify(allEvents));
    
    // Trigger update in monitoring page
    window.dispatchEvent(new CustomEvent('sensorsUpdated'));
    window.dispatchEvent(new CustomEvent('systemEventsUpdated'));
    if (typeof loadSensorData === 'function') {
        loadSensorData();
    }
    
    alert(`Sensor "${sensor.name}" has been calibrated successfully!`);
}

// Delete sensor
function deleteSensor(id) {
    if (!confirm('Are you sure you want to delete this sensor?')) return;
    
    // Remove from current user's sensors
    sensors = sensors.filter(s => s.id !== id);
    
    // Also remove from all sensors in localStorage
    const allSensors = JSON.parse(localStorage.getItem('userSensors') || '[]');
    const filteredSensors = allSensors.filter(s => s.id !== id);
    localStorage.setItem('userSensors', JSON.stringify(filteredSensors));
    
    renderSensors();
    
    // Trigger update in monitoring page
    window.dispatchEvent(new CustomEvent('sensorsUpdated'));
    if (typeof loadSensorData === 'function') {
        loadSensorData();
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadSensors();
    renderSensors();
    
    // Listen for sensor status updates from monitoring page
    window.addEventListener('sensorsUpdated', function() {
        loadSensors();
        renderSensors();
    });
    
    // Close modal on outside click
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('sensorModal');
        if (event.target === modal) {
            closeSensorModal();
        }
    });
});


