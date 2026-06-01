// Vendor load order matches the original gulpfile.babel.js concatenation sequence.
// @rollup/plugin-inject auto-injects `$`, `jQuery`, `tocbot`, `SmoothScroll` into
// any module that references them as bare identifiers.
import 'jquery-migrate'
import 'bootstrap-sass/assets/javascripts/bootstrap/collapse'
import 'bootstrap-sass/assets/javascripts/bootstrap/modal'
import 'bootstrap-sass/assets/javascripts/bootstrap/alert'
import 'bootstrap-select/dist/js/bootstrap-select'
import moment from 'moment'
import 'moment/locale/nl'
import 'eonasdan-bootstrap-datetimepicker'
import './jquery.inlinesvg'
import './main'

// Expose globals for inline scripts in Drupal/Omeka templates that run after this bundle.
window.moment = moment
