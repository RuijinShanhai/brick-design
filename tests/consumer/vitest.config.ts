import {defineConfig} from 'vitest/config';
export default defineConfig({test:{environment:'jsdom',include:['consumer.test.tsx']}});
