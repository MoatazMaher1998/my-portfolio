<template>
  <div class="page">
    <header class="top">
      <img class="photo" :src="asset('moataz.jpg')" alt="Moataz Maher" width="88" height="88">
      <div>
        <h1>{{ profile.name }}</h1>
        <p class="role">{{ profile.role }} · {{ profile.location }}</p>
        <nav class="links" aria-label="Contact">
          <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
          <a :href="profile.linkedin" rel="noopener">LinkedIn</a>
          <a :href="profile.github" rel="noopener">GitHub</a>
          <a :href="asset(profile.cv)">CV (PDF)</a>
        </nav>
      </div>
    </header>

    <section class="intro">
      <p v-for="p in profile.intro" :key="p">{{ p }}</p>
      <p class="available"><span class="dot" aria-hidden="true" />{{ profile.available }}</p>
    </section>

    <section class="block" aria-labelledby="work">
      <h2 id="work">Selected work</h2>
      <div class="body">
        <article v-for="w in work" :key="w.name" class="item">
          <header class="item-head">
            <h3>{{ w.name }}</h3>
            <p class="meta">{{ w.kind }} <span class="sep">·</span> <span class="nowrap">{{ w.period }}</span></p>
          </header>
          <p class="summary">{{ w.summary }}</p>
          <figure v-if="w.image" class="shot">
            <img :src="asset(w.image.src)" :alt="w.image.alt" loading="lazy" width="1200" height="750">
            <figcaption>{{ w.image.caption }}</figcaption>
          </figure>
          <ul class="points">
            <li v-for="pt in w.points" :key="pt">{{ pt }}</li>
          </ul>
          <p class="stack">{{ w.stack.join(' · ') }}</p>
          <p v-if="w.link || w.note" class="foot">
            <a v-if="w.link" :href="w.link.href" rel="noopener">{{ w.link.label }} ↗</a>
            <span v-if="w.note" class="note">{{ w.note }}</span>
          </p>
        </article>
      </div>
    </section>

    <section class="block" aria-labelledby="job">
      <h2 id="job">Experience</h2>
      <div class="body">
        <header class="item-head">
          <h3>{{ job.role }}, <a :href="job.companyUrl" rel="noopener">{{ job.company }}</a></h3>
          <p class="meta"><span class="nowrap">{{ job.period }}</span> <span class="sep">·</span> {{ job.place }}</p>
        </header>
        <div v-for="t in job.teams" :key="t.name" class="team">
          <h4>
            <a v-if="t.link" :href="t.link" rel="noopener">{{ t.name }}</a>
            <template v-else>{{ t.name }}</template>
          </h4>
          <ul class="points">
            <li v-for="pt in t.points" :key="pt">{{ pt }}</li>
          </ul>
        </div>
        <p class="edu">
          <strong>{{ education.degree }}</strong><br>
          {{ education.school }}, {{ education.period }}
        </p>
      </div>
    </section>

    <section class="block" aria-labelledby="skills">
      <h2 id="skills">Tools</h2>
      <div class="body">
        <dl class="skills">
          <template v-for="s in skills" :key="s.group">
            <dt>{{ s.group }}</dt>
            <dd>{{ s.items }}</dd>
          </template>
        </dl>
      </div>
    </section>

    <section class="block" aria-labelledby="approach">
      <h2 id="approach">How I work</h2>
      <div class="body prose">
        <p v-for="p in approach" :key="p">{{ p }}</p>
      </div>
    </section>

    <section class="block" aria-labelledby="outside">
      <h2 id="outside">Outside work</h2>
      <div class="body prose">
        <p v-for="p in outside.text" :key="p">{{ p }}</p>
        <div class="photos">
          <img v-for="ph in outside.photos" :key="ph.src" :src="asset(ph.src)" :alt="ph.alt" loading="lazy">
        </div>
      </div>
    </section>

    <footer class="end">
      <p>
        Best way to reach me: <a :href="`mailto:${profile.email}`">{{ profile.email }}</a>
      </p>
      <p class="small">Built with Nuxt. Updated {{ updated }}.</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { profile, work, job, skills, approach, education, outside } from '~/content/profile'

const base = useRuntimeConfig().app.baseURL.replace(/\/$/, '')
const asset = (p: string) => `${base}/${p}`
const updated = 'December 2026'

useHead({
  title: 'Moataz Maher · Full Stack Engineer (Java, Spring Boot, Angular, Nuxt)',
  meta: [
    { name: 'description', content: 'Full stack engineer in Alexandria, Egypt. Java and Spring Boot backends, Angular and Nuxt frontends. novomind since 2022; freelance ERP, e-commerce and payments work.' },
    { property: 'og:title', content: 'Moataz Maher · Full Stack Engineer' },
    { property: 'og:description', content: 'Java and Spring Boot backends, Angular and Nuxt frontends. Open to remote roles and freelance work.' },
    { property: 'og:type', content: 'website' },
  ],
})
</script>
