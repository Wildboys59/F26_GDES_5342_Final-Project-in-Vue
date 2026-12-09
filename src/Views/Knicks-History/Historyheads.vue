<script setup>
import HistoryCard from "@/Views/Knicks-History/HistoryCard.vue";

const Knicks1 = { /* Javascript Object */
  decades: '1940s',
  description: "The Beginning (1946–1949)",
  Paragraph: "The New York Knicks were founded in 1946 as one of the original teams in the Basketball Association of America (BAA), which later became the NBA. They played their first games at Madison Square Garden and quickly established themselves as a competitive team. The Knicks reached the playoffs in each of their first four seasons, helping establish New York as an important basketball market.",
}

const Knicks2 = {
  decades: '1950s',
  description: 'Early Championship Contenders',
  paragraph: "During the 1950s, the Knicks became one of the NBA's early powerhouses. They reached three consecutive NBA Finals from 1951 to 1953 but lost all three championships to the Rochester Royals and Minneapolis Lakers. Led by players such as Harry Gallatin, Carl Braun and Dick McGuire, the Knicks remained competitive throughout much of the decade but couldn't capture their first championship.",
}
const Knicks3 = {
  decades: '1960s',
  description: 'Rebuilding and Becoming a Powerhouse',
  paragraph: "The Knicks struggled during the early and middle parts of the 1960s before beginning to rebuild around new talent. They drafted Willis Reed in 1964 and acquired Walt Frazier in 1967. Under head coach Red Holzman, the team developed a strong identity built around teamwork, passing and defense. By the end of the decade, the Knicks had transformed into one of the NBA's strongest teams, winning 60 games during 1969–70 season",
}
const Knicks4 = {
  decades: '1970s',
  description: 'The Golden Era',
  paragraph: "The 1970s marked the greatest period in Knicks history, as the franchise captured its first two NBA championships. In 1970, New York defeated the Los Angeles Lakers in the Finals,with Willis Reed famously returning for Game 7 despite a leg injury. Walt Frazier also delivered an incredible performance in the deciding game.The Knicks returned to the Finals in 1972 but lost to the Lakers before defeating them again in 1973 to win their second championship. Other important players included Earl Monroe, Dave DeBusschere and Bill Bradley.",
}
const Knicks5 = {
  decades: '1980s',
  description: 'The Patrick Ewing Era Begins',
  paragraph: "The Knicks experienced several rebuilding seasons during the early 1980s before drafting Patrick Ewing first overall in 1985. Ewing quickly became the face of the franchise and one of the NBA's best centers. Bernard King was another major star during the decade, helping bring excitement back to New York basketball. By the end of the 1980s, the Knicks had returned to the playoffs and were beginning to develop the tough defensive identity that would define the 90s.",
}
const Knicks6 = {
  decades: '1990s',
  description: 'The Ewing Era Continues',
  paragraph: "The 1990s were one of the most competitive periods in Knicks history. Led by Patrick Ewing and coached by Pat Riley during the early part of the decade, New York became known for its physical defense and intense rivalries with the Chicago Bulls, Indiana Pacers and Miami Heat.The Knicks reached the NBA Finals in 1994 but lost to the Houston Rockets. They returned to the Finals in 1999 but lost to the San Antonio Spurs. Other important players included John Starks, Charles Oakley, Allan Houston and Latrell Sprewell. Despite never winning a championship during this era, the Knicks consistently competed against some of the NBA's best teams.",
}
const Knicks7 = {
  decades: '2000s',
  description: 'The Dark Years',
  paragraph: "The 2000s marked a difficult period for the Knicks following Patrick Ewing's departure in 2000. The franchise struggled to replace its longtime superstar and experienced frequent coaching and management changes. Players such as Stephon Marbury became major parts of the team, but the Knicks struggled to build a consistent winning roster. They made the playoffs only twice throughout the decade, making this one of the least successful periods in franchise history.",
}
const Knicks8 = {
  decades: '2010s',
  description: 'Carmelo Anthony and Rebuild',
  paragraph: "The Knicks experienced a brief return to relevance after acquiring Carmelo Anthony in 2011. Anthony became the team's leading scorer and helped New York return to the playoffs. Their best season came in 2012–13, when they won 54 games, captured the Atlantic Division title and reached the second round of the playoffs before losing to the Indiana Pacers. However, the team struggled to maintain that success in the following years. The Knicks eventually entered another rebuilding period, drafting Kristaps Porziņģis in 2015.",
}
const Knicks9 = {
  decades: '2020s',
  description: 'The Modern Knicks Revival',
  paragraph: "The 2020s have marked a major turnaround for the Knicks. After hiring Leon Rose as team president in 2020, the organization rebuilt its roster and strengthened its culture. The acquisition of Jalen Brunson in 2022 became a major turning point, as he developed into the franchise's superstar and leader. The Knicks returned to the second round of the playoffs in 2023 and 2024 before reaching the Eastern Conference Finals in 2025. With players such as Brunson, Karl-Anthony Towns, OG Anunoby and Mikal Bridges, New York has re-established itself as a serious championship contender with a championship in 2026.",
}

const faculty = [Knicks1, Knicks2, Knicks3, Knicks4, Knicks5, Knicks6, Knicks7, Knicks8, Knicks9]
</script>

<template>

  <HistoryCard their-info="Knicks1"/>
  <HistoryCard their-info="Knicks2"/>
  <HistoryCard their-info="Knicks3"/>
  <HistoryCard their-info="Knicks4"/>
  <HistoryCard their-info="Knicks5"/>
  <HistoryCard their-info="Knicks6"/>
  <HistoryCard their-info="Knicks7"/>
  <HistoryCard their-info="Knicks8"/>
  <HistoryCard their-info="Knicks9"/>

  <history-card v-for="somebody in faculty" :their-info="somebody"/>

</template>

<style scoped>

</style>