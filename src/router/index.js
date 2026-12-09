import {createRouter, createWebHistory} from 'vue-router'

/*Insert our imported sections here/*
 */
import KnicksHistory from '@/views/HistoryPage.vue';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/',
            name: 'home',
            component: KnicksHomepage,
            meta: {
                prettyName: 'Home page',
                hideMe: true,
            }
        },
        {
            path: '/Knicksoster',
            name: 'roster',
            component: KnicksRoster,
            meta: {
                prettyName: 'roster',
            }
        },
        {
            path: '/historypage',
            name: 'history',
            component: KnicksHistory,
            redirect: {name: 'Knickshistory'},
            /* These are this page's route's) child routes (or pages) */
            children: [
                {
                    path: '',
                    name: 'new-faculty',
                    component: NewFaculty,
                }
            ],
            meta: {
                prettyName: 'Faculty and Staff',
            }
        }
    ],
})

export default router