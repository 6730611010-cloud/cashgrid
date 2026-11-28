export default (/* ctx */) => {
  return {
    boot: [
      'axios'
    ],

    css: [
      'app.scss'
    ],

  
    extras: [
      'roboto-font',
      'material-icons'
    ],

    build: {
      target: {
        browser: ['es2022', 'firefox115', 'chrome115', 'safari14'],
        node: 'node20'
      },
      vueRouterMode: 'history',
      env: {
        QCLI_API_URL: process.env.QCLI_API_URL,
        QCLI_APP_TITLE: process.env.QCLI_APP_TITLE
      }
    },

    devServer: {
      open: true
    },

    framework: {
      config: {},
      plugins: [
        'Notify',
        'Dialog'
      ]
    },

    animations: [],

    ssr: {
      prodPort: 3000,
      middlewares: [
        'render'
      ],
      pwa: false
    },

    pwa: {
      workboxMode: 'GenerateSW'
    },

    cordova: {},

    capacitor: {
      hideSplashscreen: true
    },

    electron: {
      preloadScripts: ['electron-preload'],
      inspectPort: 5858,
      bundler: 'packager',
      packager: {},
      builder: {
        appId: 'moneyflow'
      }
    },

    bex: {
      extraScripts: []
    }
  }
}