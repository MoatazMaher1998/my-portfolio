<template>
  <div class="layout">
    <!-- Left: who, what, where to reach me. Sticky on wide screens. -->
    <header class="side">
      <img class="photo" :src="asset('moataz.jpg')" alt="Moataz Maher" width="96" height="96">
      <h1>{{ profile.name }}</h1>
      <p class="role">
        {{ profile.role }} at
        <a class="nm-inline" :href="job.companyUrl" rel="noopener" aria-label="novomind">
          <NovomindLogo />
        </a>
      </p>
      <p class="tagline">{{ profile.tagline }}</p>

      <nav class="toc" aria-label="Sections">
        <a href="#experience">Experience</a>
        <a href="#projects">Freelance work</a>
        <a href="#toolbox">Toolbox</a>
        <a href="#how-i-work">How I work</a>
        <a href="#off-the-clock">Off the clock</a>
      </nav>

      <p class="status"><span class="dot" aria-hidden="true" />{{ profile.available }}</p>
      <p><a class="btn" :href="`mailto:${profile.email}`" data-goatcounter-click="email-button" data-goatcounter-title="Email me button">Email me</a></p>

      <ul class="contact">
        <li><a :href="`mailto:${profile.email}`">✉ {{ profile.email }}</a></li>
        <li><a :href="profile.linkedin" target="_blank" rel="noopener" data-goatcounter-click="linkedin" data-goatcounter-title="LinkedIn">LinkedIn ↗</a></li>
        <li><a :href="profile.github" target="_blank" rel="noopener" data-goatcounter-click="github" data-goatcounter-title="GitHub">GitHub ↗</a></li>
        <li><a :href="asset(profile.cv)" target="_blank" data-goatcounter-click="cv-download" data-goatcounter-title="CV download" data-goatcounter-no-session="1">CV (PDF) ↗</a></li>
      </ul>
      <p class="where">{{ profile.location }} · {{ profile.timezone }}<br>{{ profile.languages }}</p>
    </header>

    <main class="main">
      <section class="about" aria-label="About">
        <!-- eslint-disable-next-line vue/no-v-html -->
        <p v-for="(p, i) in profile.about" :key="i" v-html="p" />
      </section>

      <!-- novomind always first -->
      <section id="experience" aria-labelledby="h-exp">
        <h2 id="h-exp">Experience</h2>
        <article class="card job">
          <div class="job-top">
            <a :href="job.companyUrl" target="_blank" rel="noopener" class="nm-big" aria-label="novomind website">
              <NovomindLogo />
            </a>
            <span class="badge">Current</span>
          </div>
          <h3>{{ job.role }}</h3>
          <p class="meta">{{ job.period }} · {{ job.place }}</p>
          <p class="lead">{{ job.summary }}</p>
          <p class="pills">
            <a v-for="l in job.links" :key="l.href" :href="l.href" target="_blank" rel="noopener" class="pill-link">{{ l.label }} ↗</a>
          </p>
          <div v-for="t in job.teams" :key="t.name" class="team">
            <h4>{{ t.name }}</h4>
            <ul>
              <li v-for="pt in t.points" :key="pt">{{ pt }}</li>
            </ul>
          </div>
          <p class="chips">
            <span v-for="s in job.stack" :key="s" class="chip">{{ s }}</span>
          </p>
        </article>
      </section>

      <section id="projects" aria-labelledby="h-proj">
        <h2 id="h-proj">Freelance and contract work</h2>
        <article v-for="p in projects.filter(x => !x.compact)" :key="p.name" class="card project">
          <header>
            <h3>
              <a v-if="p.link" :href="p.link.href" target="_blank" rel="noopener">{{ p.name }} ↗</a>
              <template v-else>{{ p.name }}</template>
            </h3>
            <p class="meta">{{ p.role }} · <span class="nowrap">{{ p.period }}</span></p>
          </header>
          <p class="lead">{{ p.summary }}</p>
          <figure v-if="p.image" class="shot">
            <a :href="p.link ? p.link.href : asset(p.image.src)" target="_blank" rel="noopener" :title="p.link ? `Open ${p.link.label}` : 'Open full size'">
              <img :src="asset(p.image.src)" :alt="p.image.alt" loading="lazy" width="1200" :height="p.image.wide ? 234 : 740">
            </a>
            <figcaption>{{ p.image.caption }}<template v-if="!p.link"> Click to open full size.</template></figcaption>
          </figure>
          <ul>
            <li v-for="pt in p.points" :key="pt">{{ pt }}</li>
          </ul>
          <p class="chips">
            <span v-for="s in p.stack" :key="s" class="chip">{{ s }}</span>
          </p>
          <p v-if="p.note" class="foot note">{{ p.note }}</p>
        </article>

        <h3 v-if="projects.some(x => x.compact)" class="also-title">Smaller engagements</h3>
        <ul v-if="projects.some(x => x.compact)" class="also">
          <li v-for="p in projects.filter(x => x.compact)" :key="p.name">
            <p class="also-head">
              <a v-if="p.link" :href="p.link.href" target="_blank" rel="noopener"><strong>{{ p.name }} ↗</strong></a>
              <strong v-else>{{ p.name }}</strong>
              <span class="meta"> · {{ p.role }} · <span class="nowrap">{{ p.period }}</span></span>
            </p>
            <p class="also-body">{{ p.summary }} {{ p.points[0] }}</p>
          </li>
        </ul>
      </section>

      <section id="toolbox" aria-labelledby="h-tools">
        <h2 id="h-tools">Toolbox</h2>
        <dl class="skills">
          <template v-for="s in skills" :key="s.group">
            <dt>{{ s.group }}</dt>
            <dd>{{ s.items }}</dd>
          </template>
          <dt>Education</dt>
          <dd>{{ education }}</dd>
        </dl>
      </section>

      <section id="how-i-work" aria-labelledby="h-how">
        <h2 id="h-how">How I work</h2>
        <p v-for="a in approach" :key="a" class="prose">{{ a }}</p>
      </section>

      <section id="off-the-clock" aria-labelledby="h-off">
        <h2 id="h-off">{{ outside.title }}</h2>
        <p>{{ outside.text }}</p>
        <div class="photos">
          <img v-for="ph in outside.photos" :key="ph.src" :src="asset(ph.src)" :alt="ph.alt" loading="lazy" width="640" height="480">
        </div>
      </section>

      <footer class="end">
        <h2>Got a role or a project?</h2>
        <p>
          Email is quickest: <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
        </p>
        <p class="small">Built with Nuxt, hosted on GitHub Pages. Last updated December 2026.</p>
      </footer>
    </main>
  </div>
</template>

<script setup lang="ts">
import { profile, job, projects, skills, approach, education, outside } from '~/content/profile'

const base = useRuntimeConfig().app.baseURL.replace(/\/$/, '')
const asset = (p: string) => `${base}/${p}`

useHead({
  title: 'Moataz Maher · Senior Full Stack Engineer (Java, Spring Boot, Angular, .NET)',
  meta: [
    { name: 'description', content: 'Senior full stack engineer at novomind in Alexandria, Egypt. Java, Spring Boot and ASP.NET Core backends, Angular frontends, production support. Native Arabic, fluent English.' },
    { property: 'og:title', content: 'Moataz Maher · Senior Full Stack Engineer' },
    { property: 'og:description', content: 'Java and Spring Boot backends, Angular and Nuxt frontends. Full stack engineer at novomind.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:image', content: 'https://mmaher.cloud/moataz.jpg' },
    { name: 'twitter:card', content: 'summary' },
  ],
})
</script>
