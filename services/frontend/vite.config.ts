import { assertDefined } from '@manatees/shared/utils/misc.utils';
import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const environment = loadEnv(mode, process.cwd(), '');
  assertDefined(environment.MANATEES_API_URL, 'Expected MANATEES_API_URL to be set');
  assertDefined(environment.MANATEES_APP_URL, 'Expected MANATEES_APP_URL to be set');

  return {
    define: {
      // Define VITE_ vars from their backend equivalents
      'import.meta.env.VITE_MANATEES_API_URL': JSON.stringify(environment.MANATEES_API_URL),
      'import.meta.env.VITE_MANATEES_ALLOW_DEV_LOGINS': JSON.stringify(
        environment.MANATEES_ALLOW_DEV_LOGINS ?? 'false',
      ),
      'import.meta.env.VITE_MANATEES_IGNORE_NON_HUMAN_CONSTRAINTS': JSON.stringify(
        environment.MANATEES_IGNORE_NON_HUMAN_CONSTRAINTS ?? 'false',
      ),
    },
    plugins: [
      tailwindcss(),
      sveltekit({
        compilerOptions: {
          // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
          runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true),
        },
        inspector: true,

        adapter: adapter(),
      }),
    ],
    server: {
      port: 5173,
      strictPort: true,
      allowedHosts: [new URL(environment.MANATEES_APP_URL).hostname],
      // warmup: {
      //   clientFiles: [
      //     './src/routes/game/*/+page.svelte',
      //     './src/lib/components/PreGame.svelte',
      //     './src/lib/components/ActiveGame.svelte',
      //     './src/lib/components/GameCompletedDialog.svelte',
      //   ],
      //   ssrFiles: [
      //     './src/routes/game/*/+page.svelte',
      //     './src/lib/components/PreGame.svelte',
      //     './src/lib/components/ActiveGame.svelte',
      //     './src/lib/components/GameCompletedDialog.svelte',
      //   ],
      // },
    },
  };
});
