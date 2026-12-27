# Provides a Config object that can be accessed across the app. Config values
# can optionally be set using environment variables, which are stored in the
# Config object.

import os
import pathlib
import sys


class Config:
    APP = None # set when the app starts
    SECRET_KEY = None # set by environment variable
    TESTING = 'pytest' in sys.modules
    DEV = False # optionally override with environment variable
    DATABASE_CONNECTION_STRING = None # optionally override with environment variable
    DATABASE_NAME = 'app'
    INTERNAL_JS = False # if set to true by environment variable, app uses local copy of JS source
    VUE_SRC = 'https://unpkg.com/vue@3.5.29/dist/vue.esm-browser.js'
    VUE_DEVTOOLS_SRC = 'https://unpkg.com/@vue/devtools-api@8.1.1/dist/vue-devtools-api.esm-browser.js' # required for Pinia
    PINIA_SRC = 'https://unpkg.com/pinia@3.0.4/dist/pinia.esm-browser.js'
    INTERNAL_JS_PATH = pathlib.Path('/../static/js/modules').resolve() # location to store local JS source
    VUE_FN = VUE_SRC.split('/')[-1]
    VUE_DEVTOOLS_FN = VUE_DEVTOOLS_SRC.split('/')[-1]
    PINIA_FN = PINIA_SRC.split('/')[-1]

# Set config values from environment variables, if they exist.
for key, value in [x for x in os.environ.items() if hasattr(Config, x[0])]:
    if value.lower() in ['0', 'false', 'none', 'null']:
        setattr(Config, key, None)
    else:
        setattr(Config, key, value)
