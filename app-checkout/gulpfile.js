const gulp = require('gulp')
const gulpif = require('gulp-if')
const del = require('del')
const connect = require('gulp-connect')
const sourcemaps = require('gulp-sourcemaps')
const autoprefixer = require('gulp-autoprefixer')
const rename = require('gulp-rename')
const sass = require('gulp-sass')(require('sass'))

/**
    ___ _           _            _             _
  / __| |_  ___ __| |_____ _  _| |_   ___ ___| |_ _  _ _ __
 | (__| ' \/ -_) _| / / _ \ || |  _| (_-</ -_)  _| || | '_ \
  \___|_||_\___\__|_\_\___/\_,_|\__| /__/\___|\__|\_,_| .__/
                                                      |_|
 */

const webpack = require('webpack')

const isProduction = process.env.NODE_ENV === 'production'

const paths = {
  styles: {
    src: 'src/arquivos/sass/*.{scss,css,sass}',
    lib: 'src/arquivos/sass/lib',
    watch: 'src/arquivos/sass/**/*.scss',
  },
  scripts: {
    watch: 'src/arquivos/js/**/*.js',
  },
  output: 'checkout-ui-custom',
  outputStatic: 'checkout-ui-custom',
  tmp: '.temp',
}

function clean() {
  return del([paths.output, paths.tmp])
}

function styles() {
  return gulp
    .src(paths.styles.src)
    .pipe(gulpif(!isProduction, sourcemaps.init()))
    .pipe(
      sass({
        outputStyle: 'compressed',
      }).on('error', sass.logError)
    )
    .pipe(
      autoprefixer({
        cascade: false,
      })
    )
    .pipe(
      rename({
        extname: '.css',
      })
    )
    .pipe(gulpif(!isProduction, sourcemaps.write()))
    .pipe(gulp.dest(paths.outputStatic))
    .pipe(connect.reload())
}

function scripts() {
  let webpackConfig = require('./webpack.dev.js')

  if (process.env.NODE_ENV === 'production') {
    webpackConfig = require('./webpack.prod.js')
  }

  return new Promise((resolve) =>
    webpack(webpackConfig, (err, stats) => {
      if (err) console.log('Webpack', err)

      console.log(
        stats.toString({
          all: false,
          modules: false,
          maxModules: 0,
          errors: true,
          warnings: true,
          moduleTrace: true,
          errorDetails: true,
          colors: true,
          chunks: true,
        })
      )

      resolve()
      connect.reload()
    })
  )
}

function watch() {
  devServer()
  gulp.watch(paths.scripts.watch, { ignoreInitial: false }, scripts)
  gulp.watch(paths.styles.watch, { ignoreInitial: false }, styles)
}

function devServer() {
  connect.server({
    root: paths.output,
    livereload: true,
    port: 3000,
  })
}

const build = gulp.series(clean, gulp.parallel(scripts, styles))

exports.build = build
exports.clean = clean
exports.scripts = scripts
exports.styles = styles
exports.devServer = devServer
exports.watch = gulp.series(build, watch)
