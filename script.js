 // BAR CHART DATA
    var barData = [
      { label: 'Mon', value: 4200 },
      { label: 'Tue', value: 6800 },
      { label: 'Wed', value: 5400 },
      { label: 'Thu', value: 7200 },
      { label: 'Fri', value: 8500 },
      { label: 'Sat', value: 6300 },
      { label: 'Sun', value: 5100 }
    ];

    // RENDER BAR CHART
    function renderBarChart() {
      var container = document.getElementById('bar-chart');
      var maxValue = 0;
      for (var i = 0; i < barData.length; i++) {
        if (barData[i].value > maxValue) maxValue = barData[i].value;
      }

      var html = '';
      for (var i = 0; i < barData.length; i++) {
        var height = (barData[i].value / maxValue) * 100;
        html += '<div class="bar-item">' +
          '<div class="bar" style="height:' + height + '%"></div>' +
          '<div class="bar-label">' + barData[i].label + '</div>' +
        '</div>';
      }
      container.innerHTML = html;
    }
    // RENDER USERS TABLE
    function renderUsers() {
      var tbody = document.getElementById('users-table');
      var html = '';

      for (var i = 0; i < users.length; i++) {
        var u = users[i];
        var initial = u.name.charAt(0).toUpperCase();
        var statusClass = 'status-' + u.status;

        html += '<tr>' +
          '<td><div class="user-cell"><div class="user-avatar">' + initial + '</div><span>' + u.name + '</span></div></td>' +
          '<td>' + u.email + '</td>' +
          '<td>' + u.role + '</td>' +
          '<td><span class="status-badge ' + statusClass + '">' + u.status.charAt(0).toUpperCase() + u.status.slice(1) + '</span></td>' +
          '<td>' + u.joined + '</td>' +
        '</tr>';
      }

      tbody.innerHTML = html;
    }

    // INIT
    renderBarChart();
    renderUsers();