<script setup>
import MainTemplate from '@/views/templates/MainTemplate.vue';
</script>

<template>
  <MainTemplate>
    <h1>2026–27 SEASON</h1>
    <section class="next-game">
      <h3>NEXT UP • NOV 25</h3>
      <h2>CLEVELAND CAVALIERS AT NEW YORK KNICKS</h2>
      <p>7:30 PM ET • MADISON SQUARE GARDEN</p>
    </section>
    <div class="schedule-grid">
      <section class="month">
        <h3>NOVEMBER 2026</h3>
        <table>
          <tr><td>NOV 25</td><td>VS CLEVELAND</td><td>7:30 PM</td></tr>
          <tr><td>NOV 27</td><td>VS MIAMI</td><td>7:30 PM</td></tr>
          <tr><td>NOV 29</td><td>VS ATLANTA</td><td>6:00 PM</td></tr>
        </table>
        <p class="cup">DEC 6–10 NBA CUP GAMES TBD</p>
      </section>
      <section class="month">
        <h3>DECEMBER 2026</h3>
        <table>
          <tr><td>DEC 01</td><td>@ CHICAGO</td><td>8:00 PM</td></tr>
          <tr><td>DEC 02</td><td>@ MILWAUKEE</td><td>8:00 PM</td></tr>
          <tr><td>DEC 12</td><td>@ MIAMI</td><td>8:30 PM</td></tr>
          <tr><td>DEC 14</td><td>@ HOUSTON</td><td>8:30 PM</td></tr>
          <tr><td>DEC 16</td><td>@ NEW ORLEANS</td><td>8:00 PM</td></tr>
          <tr><td>DEC 18</td><td>@ WASHINGTON</td><td>7:00 PM</td></tr>
          <tr><td>DEC 21</td><td>@ CLEVELAND</td><td>7:00 PM</td></tr>
          <tr><td>DEC 23</td><td>VS UTAH</td><td>7:30 PM</td></tr>
          <tr><td>DEC 25</td><td>VS SAN ANTONIO</td><td>12:00 PM</td></tr>
          <tr><td>DEC 27</td><td>VS BROOKLYN</td><td>6:00 PM</td></tr>
          <tr><td>DEC 30</td><td>@ UTAH</td><td>9:00 PM</td></tr>
          <tr><td>DEC 31</td><td>@ PHOENIX</td><td>9:00 PM</td></tr>
        </table>
      </section>
      <section class="month">
        <h3>JANUARY 2027</h3>
        <table>
          <tr><td>JAN 02</td><td>@ DENVER</td><td>5:00 PM</td></tr>
          <tr><td>JAN 04</td><td>@ PORTLAND</td><td>10:00 PM</td></tr>
          <tr><td>JAN 06</td><td>@ GOLDEN STATE</td><td>10:00 PM</td></tr>
          <tr><td>JAN 08</td><td>@ SACRAMENTO</td><td>10:00 PM</td></tr>
          <tr><td>JAN 11</td><td>VS DENVER</td><td>7:30 PM</td></tr>
          <tr><td>JAN 13</td><td>@ BOSTON</td><td>7:00 PM</td></tr>
          <tr><td>JAN 14</td><td>VS MIAMI</td><td>7:30 PM</td></tr>
          <tr><td>JAN 16</td><td>VS DALLAS</td><td>7:30 PM</td></tr>
          <tr><td>JAN 18</td><td>VS MINNESOTA</td><td>5:00 PM</td></tr>
          <tr><td>JAN 20</td><td>VS TORONTO</td><td>7:30 PM</td></tr>
          <tr><td>JAN 22</td><td>@ ATLANTA</td><td>7:00 PM</td></tr>
          <tr><td>JAN 24</td><td>VS LA CLIPPERS</td><td>7:00 PM</td></tr>
          <tr><td>JAN 26</td><td>VS PHOENIX</td><td>7:30 PM</td></tr>
          <tr><td>JAN 28</td><td>VS ATLANTA</td><td>7:30 PM</td></tr>
        </table>
      </section>
    </div>
  </MainTemplate>
</template>

<style scoped>
h1 {
  color: #f48328;
  font-size: 28px;
  margin: 0 0 20px;
}

.next-game {
  background-color: #0c395b;
  border-radius: 6px;
  padding: 18px;
  margin-bottom: 24px;
}
.next-game h3 {
  color: #f48328;
  font-size: 14px;
  margin: 0 0 8px;
}
.next-game h2 {
  font-size: 20px;
  margin: 0 0 8px;
}
.next-game p {
  font-size: 14px;
  margin: 0;
}
.schedule-grid {
  display: flex;
  gap: 16px;
}
.month {
  flex: 1;
  min-width: 0;
}
.month h3 {
  color: #f48328;
  font-size: 18px;
  margin: 0 0 12px;
}
table {
  width: 100%;
  border-collapse: collapse;
}
td {
  background-color: white;
  color: #0c395b;
  border-bottom: 3px solid #0d6eaa;
  padding: 10px 6px;
  font-size: 12px;
}
.cup {
  color: white;
  font-size: 13px;
}
@media screen and (max-width: 950px) {
  .schedule-grid {
    flex-direction: column;
  }
  .month {
    width: 100%;
  }
}
</style>
