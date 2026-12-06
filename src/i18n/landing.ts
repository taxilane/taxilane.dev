export type Locale = 'en' | 'es';

type Feature = {
  sign: string;
  title: string;
  body: string;
};

type Saving = {
  title: string;
  body: string;
};

type Demo = {
  id: 'backend-demo' | 'mobile-demo';
  title: string;
  caption: string;
};

export type LandingCopy = {
  meta: {
    title: string;
    description: string;
  };
  header: {
    docs: string;
    github: string;
    otherLanguage: string;
    otherLanguageLabel: string;
    themeLabel: string;
    themeDark: string;
    themeLight: string;
    themeAuto: string;
  };
  hero: {
    sign: string;
    tagline: string;
    getStarted: string;
    viewSource: string;
    formerly: string;
  };
  problem: {
    sign: string;
    title: string;
    intro: string;
    collisions: string[];
    outro: string;
  };
  features: {
    sign: string;
    title: string;
    items: Feature[];
  };
  savings: {
    sign: string;
    title: string;
    intro: string;
    items: Saving[];
  };
  demo: {
    sign: string;
    title: string;
    intro: string;
    items: Demo[];
  };
  install: {
    sign: string;
    title: string;
    intro: string;
    macOs: string;
    windows: string;
    linux: string;
    linuxBody: string;
    releasesLink: string;
    copy: string;
    copied: string;
    windowsNote: string;
    allOptions: string;
  };
  footer: {
    docs: string;
    github: string;
    license: string;
  };
};

export const landing: Record<Locale, LandingCopy> = {
  en: {
    meta: {
      title: 'Taxilane: run coding agents in parallel without collisions',
      description:
        'Taxilane gives every coding agent its own Git worktree and its own environment, so several agents can work on the same project, on the same machine, at the same time.',
    },
    header: {
      docs: 'Docs',
      github: 'GitHub',
      otherLanguage: 'Español',
      otherLanguageLabel: 'Leer en español',
      themeLabel: 'Theme',
      themeDark: 'Dark',
      themeLight: 'Light',
      themeAuto: 'Auto',
    },
    hero: {
      sign: 'Parallel coding agents',
      tagline:
        'Run several coding agents on the same project at once, each in its own worktree with its own ports, services and devices, without them stepping on each other.',
      getStarted: 'Get started',
      viewSource: 'View on GitHub',
      formerly: 'Formerly ShogunAi. Open source, for macOS, Windows and Linux.',
    },
    problem: {
      sign: 'The problem',
      title: 'A worktree isolates an agent’s code, not its environment',
      intro:
        'Claude Code, Codex or Cursor can give each agent its own Git worktree, so their code never collides. The trouble starts when all of them try to run the project:',
      collisions: [
        'The local files the build needs, like a `.env` or a `local.properties`, aren’t in Git.',
        'The second agent finds port 8080 already taken.',
        'Two `docker compose up` runs share containers, and one agent ends up testing the other one’s code without any error.',
        'Two agents installing on the same emulator or simulator overwrite each other’s app.',
        'Every worktree leaves Gradle daemons and build caches behind that eat memory and disk.',
      ],
      outro:
        'Either each agent spends its session fighting the environment, or you end up directing traffic. Taxilane takes that job.',
    },
    features: {
      sign: 'What it does',
      title: 'The environment layer for agents working in parallel',
      items: [
        {
          sign: 'A1',
          title: 'Provisioned worktrees',
          body: 'Creates and removes Git worktrees from new, existing or remote branches, and copies or links the local files each one needs to build, as the repository declares once in a file versioned with its code.',
        },
        {
          sign: 'A2',
          title: 'An environment per worktree',
          body: 'Each worktree gets its own reserved ports, its own Docker Compose project, its own Android emulator and iOS simulator, Gradle daemons with bounded memory and a shared Xcode cache. When no more devices fit, an agent waits its turn.',
        },
        {
          sign: 'A3',
          title: 'The control tower',
          body: 'A desktop app that shows every worktree across your projects at a glance: which agent is working, which one is waiting for you and which one is done. It opens them in your terminal, IDE or Herdr and cleans up the merged ones.',
        },
        {
          sign: 'A4',
          title: 'Works with your agent',
          body: 'It doesn’t run agents or replace your tool. With its hooks, `claude --worktree` creates provisioned worktrees, and there are recipes for Herdr, Cursor, Codex, direnv or any script. Every command can print JSON for your scripts.',
        },
      ],
    },
    savings: {
      sign: 'Why it pays off',
      title: 'Tokens go to your code, not to the environment',
      intro:
        'An agent that trips over its environment doesn’t stop: it reads logs, tries again and spends its tokens on a failure that has nothing to do with the code. Taxilane removes those failures before they cost you.',
      items: [
        {
          title: 'Less environment debugging',
          body: 'Port 8080 already taken, a missing `.env`, its app on the emulator overwritten by another agent: none of it is in the code, yet the agent sets out to debug it. With its own ports, files and devices, those failures stop happening.',
        },
        {
          title: 'Fewer false diagnoses',
          body: 'When two Docker Compose runs share containers, one agent tests another one’s code, “fixes” something that wasn’t broken, spends tokens on it and introduces bugs. With a Compose project per worktree, the code it tests is its own.',
        },
        {
          title: 'Less setup by hand',
          body: 'Every worktree starts with the local files it needs to build, so you don’t have to ask the agent, session after session, to copy files or configure things.',
        },
      ],
    },
    demo: {
      sign: 'See it working',
      title: 'Three agents, one project',
      intro:
        'Three Claude Code sessions on three tasks, first without Taxilane and then with it. The videos were recorded under its former name, ShogunAi.',
      items: [
        {
          id: 'backend-demo',
          title: 'On a backend',
          caption:
            'Each agent gets its own ports and Docker Compose project, brings up its database and API without asking, and the control tower shows who is working, who is waiting and who is done.',
        },
        {
          id: 'mobile-demo',
          title: 'On a mobile app',
          caption:
            'Without Taxilane, three agents overwrite each other’s app on one emulator and one simulator. With it, each one gets its own devices, the third waits its turn, and none of the six screenshots is stepped on.',
        },
      ],
    },
    install: {
      sign: 'Install',
      title: 'Get it running in a minute',
      intro:
        'A desktop app with its command-line tool built in. Every installer bundles its own runtime: you don’t need a JDK.',
      macOs: 'macOS',
      windows: 'Windows',
      linux: 'Linux',
      linuxBody:
        'Download the .deb, or the installer for any other system, from the latest release.',
      releasesLink: 'Latest release',
      copy: 'Copy',
      copied: 'Copied',
      windowsNote:
        'The winget package is on its way. Until then, use Scoop or the .msi from the latest release.',
      allOptions: 'All installation options',
    },
    footer: {
      docs: 'Documentation',
      github: 'Source on GitHub',
      license: 'Taxilane is open source under the Apache License 2.0.',
    },
  },
  es: {
    meta: {
      title: 'Taxilane: agentes de programación en paralelo sin choques',
      description:
        'Taxilane da a cada agente de programación su propio worktree de Git y su propio entorno, para que varios agentes trabajen a la vez en el mismo proyecto y en la misma máquina.',
    },
    header: {
      docs: 'Documentación',
      github: 'GitHub',
      otherLanguage: 'English',
      otherLanguageLabel: 'Read in English',
      themeLabel: 'Tema',
      themeDark: 'Oscuro',
      themeLight: 'Claro',
      themeAuto: 'Auto',
    },
    hero: {
      sign: 'Agentes de programación en paralelo',
      tagline:
        'Ejecuta varios agentes de programación a la vez en el mismo proyecto, cada uno en su worktree con sus puertos, sus servicios y sus dispositivos, sin que se pisen entre ellos.',
      getStarted: 'Empezar',
      viewSource: 'Ver en GitHub',
      formerly: 'Antes ShogunAi. Código abierto, para macOS, Windows y Linux.',
    },
    problem: {
      sign: 'El problema',
      title: 'Un worktree aísla el código de un agente, no su entorno',
      intro:
        'Claude Code, Codex o Cursor pueden dar a cada agente su propio worktree de Git, así que su código nunca choca. El problema empieza cuando todos intentan ejecutar el proyecto:',
      collisions: [
        'Los archivos locales que necesita la compilación, como un `.env` o un `local.properties`, no están en Git.',
        'El segundo agente se encuentra el puerto 8080 ocupado.',
        'Dos `docker compose up` comparten contenedores, y un agente acaba probando el código del otro sin ningún error.',
        'Dos agentes que instalan en el mismo emulador o simulador se sobrescriben la app.',
        'Cada worktree deja daemons de Gradle y cachés de compilación que se comen la memoria y el disco.',
      ],
      outro:
        'O cada agente se pasa la sesión peleándose con el entorno, o acabas dirigiendo el tráfico tú. Taxilane se encarga de eso.',
    },
    features: {
      sign: 'Qué hace',
      title: 'La capa de entorno para agentes que trabajan en paralelo',
      items: [
        {
          sign: 'A1',
          title: 'Worktrees aprovisionados',
          body: 'Crea y elimina worktrees de Git desde ramas nuevas, existentes o remotas, y copia o enlaza los archivos locales que cada uno necesita para compilar, tal como el repositorio declara una vez en un archivo versionado con su código.',
        },
        {
          sign: 'A2',
          title: 'Un entorno por worktree',
          body: 'Cada worktree recibe sus propios puertos reservados, su propio proyecto de Docker Compose, su emulador de Android y su simulador de iOS, daemons de Gradle con memoria acotada y una caché de Xcode compartida. Cuando no caben más dispositivos, el agente espera su turno.',
        },
        {
          sign: 'A3',
          title: 'La torre de control',
          body: 'Una app de escritorio que muestra de un vistazo todos los worktrees de tus proyectos: qué agente está trabajando, cuál te está esperando y cuál ha terminado. Los abre en tu terminal, tu IDE o Herdr y limpia los ya mergeados.',
        },
        {
          sign: 'A4',
          title: 'Funciona con tu agente',
          body: 'No ejecuta agentes ni sustituye tu herramienta. Con sus hooks, `claude --worktree` crea worktrees aprovisionados, y hay recetas para Herdr, Cursor, Codex, direnv o cualquier script. Todos sus comandos pueden imprimir JSON para tus scripts.',
        },
      ],
    },
    savings: {
      sign: 'Por qué compensa',
      title: 'Los tokens van a tu código, no al entorno',
      intro:
        'Un agente que tropieza con su entorno no se detiene: lee logs, lo vuelve a intentar y gasta sus tokens en un fallo que no tiene nada que ver con el código. Taxilane quita esos fallos antes de que te cuesten.',
      items: [
        {
          title: 'Menos depuración del entorno',
          body: 'El puerto 8080 ocupado, un `.env` que falta, su app del emulador sobrescrita por otro agente: nada de eso está en el código, pero el agente se pone a depurarlo. Con sus propios puertos, archivos y dispositivos, esos fallos dejan de pasar.',
        },
        {
          title: 'Menos falsos diagnósticos',
          body: 'Si dos `docker compose up` comparten contenedores, un agente prueba el código de otro, «arregla» algo que no estaba roto, gasta tokens en ello y mete errores. Con un proyecto de Compose por worktree, el código que prueba es el suyo.',
        },
        {
          title: 'Menos preparación a mano',
          body: 'Cada worktree arranca con los archivos locales que necesita para compilar, así que no hay que pedirle al agente en cada sesión que copie archivos o configure cosas.',
        },
      ],
    },
    demo: {
      sign: 'Míralo en marcha',
      title: 'Tres agentes, un proyecto',
      intro:
        'Tres sesiones de Claude Code con tres tareas, primero sin Taxilane y luego con él. Los vídeos se grabaron con su nombre anterior, ShogunAi.',
      items: [
        {
          id: 'backend-demo',
          title: 'En un backend',
          caption:
            'Cada agente recibe sus puertos y su proyecto de Docker Compose, levanta su base de datos y su API sin preguntar, y la torre de control muestra quién trabaja, quién espera y quién ha acabado.',
        },
        {
          id: 'mobile-demo',
          title: 'En una app móvil',
          caption:
            'Sin Taxilane, tres agentes se sobrescriben la app en un mismo emulador y un mismo simulador. Con él, cada uno recibe sus dispositivos, el tercero espera su turno y ninguna de las seis capturas sale pisada.',
        },
      ],
    },
    install: {
      sign: 'Instalación',
      title: 'Funcionando en un minuto',
      intro:
        'Una app de escritorio con su herramienta de línea de comandos incluida. Cada instalador trae su propio runtime: no necesitas un JDK.',
      macOs: 'macOS',
      windows: 'Windows',
      linux: 'Linux',
      linuxBody:
        'Descarga el .deb, o el instalador de cualquier otro sistema, desde la última versión publicada.',
      releasesLink: 'Última versión',
      copy: 'Copiar',
      copied: 'Copiado',
      windowsNote:
        'El paquete de winget está en camino. Mientras tanto, usa Scoop o el .msi de la última versión.',
      allOptions: 'Todas las opciones de instalación',
    },
    footer: {
      docs: 'Documentación',
      github: 'Código en GitHub',
      license: 'Taxilane es código abierto con licencia Apache 2.0.',
    },
  },
};
