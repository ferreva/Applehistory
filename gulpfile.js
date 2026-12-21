import gulp from 'gulp';
import browserSync from 'browser-sync';

import { paths } from './gulp/config/paths.js';
import { clean } from './gulp/tasks/clean.js';
import { svgSprites } from './gulp/tasks/sprite.js';
import { styles } from './gulp/tasks/styles.js';
import { stylesBackend } from './gulp/tasks/styles-backend.js';
import { scripts } from './gulp/tasks/scripts.js';
import { scriptsBackend } from './gulp/tasks/scripts-backend.js';
import { resources } from './gulp/tasks/resources.js';
import { images } from './gulp/tasks/images.js';
import { webpImages } from './gulp/tasks/webp.js';
import { htmlInclude } from './gulp/tasks/html-include.js';
import { cacheTask } from './gulp/tasks/cache.js';
import { rewrite } from './gulp/tasks/rewrite.js';
import { htmlMinify } from './gulp/tasks/html-minify.js';
import { zipFiles } from './gulp/tasks/zip.js';

const bs = browserSync.create();

global.app = {
  gulp,
  isProd: process.argv.includes('--build'),
  paths,
};

const watcher = (done) => {
  const startFileWatchers = () => {
    gulp.watch(app.paths.srcScss, styles);
    gulp.watch(app.paths.srcFullJs, scripts);
    gulp.watch(`${app.paths.srcPartialsFolder}/**/*.html`, htmlInclude);
    gulp.watch(`${app.paths.base.src}/*.html`, htmlInclude);
    gulp.watch(`${app.paths.resourcesFolder}/**`, resources);
    gulp.watch(`${app.paths.srcImgFolder}/**/**.{jpg,jpeg,png,svg}`, images);
    gulp.watch(`${app.paths.srcImgFolder}/**/**.{jpg,jpeg,png}`, webpImages);
    gulp.watch(app.paths.srcSvg, svgSprites);
  };

  const handleStartupError = (error) => {
    console.error('BrowserSync не удалось запустить.');

    const errors = error instanceof AggregateError
      ? error.errors
      : [error];

    errors.forEach((item, index) => {
      console.error(`Причина ${index + 1}:`, item.message || item);

      if (item.code) {
        console.error('Код ошибки:', item.code);
      }

      if (item.address) {
        console.error('Адрес:', item.address);
      }

      if (item.port) {
        console.error('Порт:', item.port);
      }
    });

    done(error);
  };

  try {
    bs.init(
      {
        server: {
          baseDir: app.paths.base.build,
        },
        notify: false,
        port: 3000,
        listen: '127.0.0.1',
        online: false,
        open: false,
        ui: false,
        logLevel: 'info',
      },
      (error) => {
        if (error) {
          handleStartupError(error);
          return;
        }

        console.log('Локальный сервер: http://127.0.0.1:3000');
        startFileWatchers();
        done();
      }
    );
  } catch (error) {
    handleStartupError(error);
  }
};

const dev = gulp.series(
  clean,
  htmlInclude,
  scripts,
  styles,
  resources,
  images,
  webpImages,
  svgSprites,
  watcher
);

const backend = gulp.series(
  clean,
  htmlInclude,
  scriptsBackend,
  stylesBackend,
  resources,
  images,
  webpImages,
  svgSprites
);

const build = gulp.series(
  clean,
  htmlInclude,
  scripts,
  styles,
  resources,
  images,
  webpImages,
  svgSprites,
  htmlMinify
);

const cache = gulp.series(cacheTask, rewrite);
const zip = zipFiles;

export { dev };
export { build };
export { backend };
export { cache };
export { zip };

gulp.task('default', dev);
