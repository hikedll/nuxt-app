<template>
  <header class="header">
    <div class="container">
      <div class="logo">
        <NuxtLink to="/">
          <h1>MyApp</h1>
        </NuxtLink>
      </div>
      <nav class="nav">
        <ul class="nav-list">
          <li class="nav-item">
            <NuxtLink to="/" class="nav-link">{{ $t("nav.home") }}</NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink :to="$localePath('/about')" class="nav-link">{{
              $t("nav.about")
            }}</NuxtLink>
          </li>
          <li class="nav-item">
            <NuxtLink :to="$localePath('/characters')" class="nav-link">

              {{ $t("nav.characters") }}</NuxtLink
            >
          </li>
          <li class="nav-item">
            <NuxtLink :to="$localePath('/profile')" class="nav-link">{{
              $t("nav.profile")
            }}</NuxtLink>
          </li>
        </ul>
      </nav>
      <div class="language-selector">
        <select
          v-model="currentLocale"
          @change="setLocale(currentLocale)"
          class="language-dropdown"
        >
          <option
            v-for="locale in locales"
            :key="locale.code"
            :value="locale.code"
          >
            {{ locale.name }}
          </option>
        </select>
      </div>

      <!-- <a
        href="#"
        v-for="locale in availableLocales"
        :key="locale.code"
        @click.prevent.stop="setLocale(locale.code)"
      >
        {{ locale.name }}
      </a> -->
    </div>
  </header>
</template>

<script setup lang="ts">
// import { useI18n } from "vue-i18n";
import { ref } from "vue";

// const { locales, setLocale } = useI18n();
const { locale, locales, setLocale } = useI18n();

const currentLocale = ref(locale.value);




const availableLocales = computed(() => {
  return locales.value.filter((i) => i.code !== locale.value);
});

</script>

<style scoped>
.header {
  background-color: #05112e;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  padding: 0.8rem 0;
  position: sticky;
  top: 0;
  z-index: 100;
  transition: all 0.3s ease;
}

.header.scrolled {
  padding: 0.6rem 0;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.18);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo h1 {
  font-size: 1.8rem;
  font-weight: 700;
  margin: 0;
  color: #ffffff;
  letter-spacing: -0.5px;
  transition: transform 0.3s ease;
}

.logo:hover h1 {
  transform: scale(1.05);
}

.nav-list {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  gap: 2rem;
}

.nav-link {
  text-decoration: none;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
  font-size: 1rem;
  padding: 0.5rem 0;
  position: relative;
  transition: all 0.3s ease;
}

.nav-link::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background-color: #ffffff;
  transition: width 0.3s ease;
}

.nav-link:hover {
  color: #ffffff;
}

.nav-link:hover::after,
.nav-link.router-link-exact-active::after {
  width: 100%;
}

.nav-link.router-link-exact-active {
  color: #ffffff;
  font-weight: 600;
}

.language-selector {
  position: relative;
}

.language-dropdown {
  background-color: transparent;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  padding: 6px 12px;
  appearance: none;
  cursor: pointer;
}

.language-dropdown option {
  background-color: #05112e;
  color: white;
}

.language-dropdown:focus {
  outline: none;
  border-color: white;
}

@media (max-width: 768px) {
  .container {
    padding: 0 1rem;
  }

  .logo h1 {
    font-size: 1.5rem;
  }

  .nav-list {
    gap: 1.2rem;
  }

  .nav-link {
    font-size: 0.9rem;
  }
}
</style>
