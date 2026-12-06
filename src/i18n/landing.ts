import type { RemovalCommand } from '../data/uninstall.ts';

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

type QuickstartStep = {
  title: string;
  body: string;
};

type RemovalGroup = {
  title: string;
  body: string;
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
    headline: string;
    tagline: string;
    getStarted: string;
    viewSource: string;
    rename: string;
    clipWithout: string;
    clipWith: string;
    clipDescription: string;
    pauseClip: string;
    playClip: string;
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
  quickstart: {
    sign: string;
    title: string;
    intro: string;
    steps: [QuickstartStep, QuickstartStep, QuickstartStep];
    installLink: string;
    registerLabel: string;
    configurationLabel: string;
    newWorktreeLabel: string;
  };
  savings: {
    sign: string;
    title: string;
    intro: string;
    items: Saving[];
    measuredFigure: string;
    measuredLabel: string;
    measuredMethod: string;
    limits: string[];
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
  requirements: {
    sign: string;
    title: string;
    needsTitle: string;
    alwaysTitle: string;
    needs: string[];
    optionalTitle: string;
    optional: string[];
    removeTitle: string;
    repository: RemovalGroup;
    machine: RemovalGroup;
    uninstall: RemovalGroup;
    commandLabels: Record<RemovalCommand['id'], string>;
  };
  maker: {
    sign: string;
    title: string;
    before: string;
    name: string;
    after: string;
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
      headline: 'Run 3 coding agents in the same repository without port, Docker or emulator conflicts',
      tagline:
        'Taxilane gives each agent its own worktree with its own ports, services and devices, so they work at the same time without stepping on each other. Open source, for macOS, Windows and Linux.',
      getStarted: 'Get started',
      viewSource: 'View on GitHub',
      rename:
        'ShogunAi was renamed Taxilane on December 5, 2026: same project, same author. The `shogun` command and `.shogunai.json` keep working until January 10, 2027.',
      clipWithout: 'Without Taxilane',
      clipWith: 'With Taxilane',
      pauseClip: 'Pause',
      playClip: 'Play',
      clipDescription:
        'Without Taxilane, an agent stops because another agent overwrote its app on the shared emulator. With Taxilane, each agent gets its own emulator and simulator, and all six screenshots come out untouched.',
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
    quickstart: {
      sign: 'Quickstart',
      title: 'Three steps, with any agent',
      intro:
        'The steps are the same whether you use Claude Code, Codex, Cursor or a script of your own: Taxilane prepares the worktree and your agent works in it.',
      steps: [
        {
          title: 'Install it and register your repository',
          body: 'Install Taxilane, then run `taxilane project add` in your repository. It registers the repository with a worktrees folder next to it and writes nothing inside it.',
        },
        {
          title: 'Declare what each worktree needs',
          body: 'Commit a `.taxilane.json` with the local files to copy and the providers to use. This one, from the demo repository, copies `.env`, gives each worktree its own Docker Compose ports and bounds Maven’s memory.',
        },
        {
          title: 'Create a worktree per task and open your agent in it',
          body: '`taxilane new` creates the worktree, provisions it and prints its path. Start any agent there.',
        },
      ],
      installLink: 'How to install',
      registerLabel: 'In your repository',
      configurationLabel: '.taxilane.json',
      newWorktreeLabel: 'For each task',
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
      measuredFigure: '7 vs 15',
      measuredLabel: 'commands spent on the environment per round of three agents, with Taxilane and without it',
      measuredMethod:
        'Measured on the taxilane-demo repository: three agents at a time in headless Claude Code sessions in auto mode, with only the repository’s own settings, over three rounds with Taxilane and three without it.',
      limits: [
        'Taxilane doesn’t reduce the tokens a task needs: it avoids the ones wasted on environment failures.',
        'Working in parallel raises total spend: three agents at once spend more than one.',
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
    requirements: {
      sign: 'Requirements',
      title: 'What it needs, and how to remove it',
      needsTitle: 'What it needs',
      alwaysTitle: 'Always',
      needs: [
        'macOS (Apple Silicon or Intel), Windows, or Linux with its `.deb`. Every installer bundles its own runtime: no JDK needed.',
        'Git 2.29 or later.',
      ],
      optionalTitle: 'Only for the features that use them',
      optional: [
        'Docker Compose 2.0 or later, with Docker’s daemon running, for a Compose project per worktree.',
        'The Android SDK, for an emulator per worktree.',
        'Xcode on macOS, for the iOS simulator and Xcode providers. The shared Xcode compilation cache needs Xcode 26 or later.',
      ],
      removeTitle: 'How to remove it',
      repository: {
        title: 'In your repository',
        body: 'Taxilane writes only the files your repository declares in `.taxilane.json`, plus its hooks in `.claude/settings.json` and its guide in `AGENTS.md` if you install them with `--project`. Each worktree’s state stays inside Git’s own folder for that worktree, `.git/worktrees/<name>/`.',
      },
      machine: {
        title: 'On your machine',
        body: 'It keeps its settings and state in `~/.taxilane/`, and adds hooks and guides to your agents only if you install them. These commands take them out; in the desktop app, “Remove command-line tool” undoes only what it created.',
      },
      uninstall: {
        title: 'Uninstall',
        body: 'Uninstall the app with the package manager you used, or like any other app if you used an installer, then delete `~/.taxilane`.',
      },
      commandLabels: {
        hooks: 'Claude Code hooks',
        guides: 'Workflow guides for Codex and Gemini',
        gradleInit: 'Gradle init script for the iOS simulator',
        homebrew: 'Homebrew',
        scoop: 'Scoop',
        winget: 'winget, once its package is published',
        projectSettings: 'In a repository where you used --project',
      },
    },
    maker: {
      sign: 'Who makes it',
      title: 'Made by one developer',
      before: 'Taxilane is made by ',
      name: 'Ciro Feliu',
      after:
        ', a developer who ran 20 to 30 worktrees with several coding agents and couldn’t give them the resources they needed: ports, services, devices and memory. Taxilane is the tool that was missing.',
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
      headline:
        'Ejecuta 3 agentes de programación en el mismo repositorio sin conflictos de puertos, Docker ni emuladores',
      tagline:
        'Taxilane da a cada agente su propio worktree con sus puertos, sus servicios y sus dispositivos, para que trabajen a la vez sin pisarse entre ellos. Código abierto, para macOS, Windows y Linux.',
      getStarted: 'Empezar',
      viewSource: 'Ver en GitHub',
      rename:
        'ShogunAi pasó a llamarse Taxilane el 5 de diciembre de 2026: mismo proyecto, mismo autor. El comando `shogun` y `.shogunai.json` siguen funcionando hasta el 10 de enero de 2027.',
      clipWithout: 'Sin Taxilane',
      clipWith: 'Con Taxilane',
      pauseClip: 'Pausar',
      playClip: 'Reproducir',
      clipDescription:
        'Sin Taxilane, un agente se detiene porque otro le ha sobrescrito la app en el emulador compartido. Con Taxilane, cada agente recibe su propio emulador y su propio simulador, y las seis capturas salen intactas.',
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
    quickstart: {
      sign: 'Inicio rápido',
      title: 'Tres pasos, con cualquier agente',
      intro:
        'Los pasos son los mismos con Claude Code, Codex, Cursor o un script propio: Taxilane prepara el worktree y tu agente trabaja en él.',
      steps: [
        {
          title: 'Instálalo y registra tu repositorio',
          body: 'Instala Taxilane y ejecuta `taxilane project add` en tu repositorio. Lo registra con una carpeta de worktrees a su lado y no escribe nada dentro de él.',
        },
        {
          title: 'Declara lo que necesita cada worktree',
          body: 'Versiona un `.taxilane.json` con los archivos locales que hay que copiar y los proveedores que usar. Este, del repositorio de la demo, copia `.env`, da a cada worktree sus propios puertos de Docker Compose y acota la memoria de Maven.',
        },
        {
          title: 'Crea un worktree por tarea y abre tu agente en él',
          body: '`taxilane new` crea el worktree, lo aprovisiona e imprime su ruta. Arranca ahí cualquier agente.',
        },
      ],
      installLink: 'Cómo instalarlo',
      registerLabel: 'En tu repositorio',
      configurationLabel: '.taxilane.json',
      newWorktreeLabel: 'Para cada tarea',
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
      measuredFigure: '7 frente a 15',
      measuredLabel: 'comandos gastados en el entorno por ronda de tres agentes, con Taxilane y sin él',
      measuredMethod:
        'Medido en el repositorio taxilane-demo: tres agentes a la vez en sesiones de Claude Code sin interfaz, en modo auto y solo con la configuración del propio repositorio, durante tres rondas con Taxilane y tres sin él.',
      limits: [
        'Taxilane no reduce los tokens que necesita una tarea: evita los que se pierden en fallos del entorno.',
        'Trabajar en paralelo sube el gasto total: tres agentes a la vez gastan más que uno.',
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
    requirements: {
      sign: 'Requisitos',
      title: 'Qué necesita y cómo quitarlo',
      needsTitle: 'Qué necesita',
      alwaysTitle: 'Siempre',
      needs: [
        'macOS (Apple Silicon o Intel), Windows, o Linux con su `.deb`. Cada instalador trae su propio runtime: no necesitas un JDK.',
        'Git 2.29 o posterior.',
      ],
      optionalTitle: 'Solo para las funciones que los usan',
      optional: [
        'Docker Compose 2.0 o posterior, con el daemon de Docker en marcha, para un proyecto de Compose por worktree.',
        'El SDK de Android, para un emulador por worktree.',
        'Xcode en macOS, para los proveedores del simulador de iOS y de Xcode. La caché de compilación de Xcode compartida necesita Xcode 26 o posterior.',
      ],
      removeTitle: 'Cómo quitarlo',
      repository: {
        title: 'En tu repositorio',
        body: 'Taxilane solo escribe los archivos que tu repositorio declara en `.taxilane.json`, además de sus hooks en `.claude/settings.json` y su guía en `AGENTS.md` si los instalas con `--project`. El estado de cada worktree se queda dentro de la carpeta que Git tiene para ese worktree, `.git/worktrees/<nombre>/`.',
      },
      machine: {
        title: 'En tu máquina',
        body: 'Guarda su configuración y su estado en `~/.taxilane/`, y añade hooks y guías a tus agentes solo si los instalas. Estos comandos los quitan; en la app de escritorio, «Remove command-line tool» deshace solo lo que creó.',
      },
      uninstall: {
        title: 'Desinstalar',
        body: 'Desinstala la app con el gestor de paquetes que usaste, o como cualquier otra app si usaste un instalador, y después borra `~/.taxilane`.',
      },
      commandLabels: {
        hooks: 'Hooks de Claude Code',
        guides: 'Guías de trabajo para Codex y Gemini',
        gradleInit: 'Script de init de Gradle para el simulador de iOS',
        homebrew: 'Homebrew',
        scoop: 'Scoop',
        winget: 'winget, cuando su paquete esté publicado',
        projectSettings: 'En un repositorio donde usaste --project',
      },
    },
    maker: {
      sign: 'Quién lo hace',
      title: 'Hecho por un desarrollador',
      before: 'Taxilane lo hace ',
      name: 'Ciro Feliu',
      after:
        ', un desarrollador que llegó a tener de 20 a 30 worktrees con varios agentes de programación y no podía darles los recursos que necesitaban: puertos, servicios, dispositivos y memoria. Taxilane es la herramienta que faltaba.',
    },
    footer: {
      docs: 'Documentación',
      github: 'Código en GitHub',
      license: 'Taxilane es código abierto con licencia Apache 2.0.',
    },
  },
};
