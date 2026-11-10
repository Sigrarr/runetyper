"use strict";

/* global App */

import "./Env.js";
import "./lib/Updater.js";
import "./lib/helpers.js";
import "./App.js";

import "./live/base/Storage.js";
import "./live/base/Dev.js";
import "./live/Literator.js";
import "./live/Writer.js";
import "./live/Commands.js";
import "./live/DomMarks.js";
import "./live/auxi/DomSignaler.js";
import "./live/auxi/ViewController.js";
import "./live/auxi/Fitter.js";
import "./live/auxi/Messages.js";
import "./live/auxi/OutFontResizer.js";
import "./live/auxi/SelectsController.js";
import "./live/auxi/ClickEvents.js";
import "./live/auxi/ClickRepeater.js";
import "./live/auxi/Selection.js";

import "./building/Constructor.js";
import "./building/MenuBuilder.js";
import "./building/KBoardBuilder.js";
import "./building/EventAssigner.js";
import "./building/auxi/buildOutline.js";
import "./building/auxi/removeLoader.js";

import "./overrides/NoGoOnCssFlexLack.js";
import "./overrides/JsStringMethodsLack.js";
import "./overrides/JsSetRangeTextLack.js";
import "./overrides/JsScrollingElementLack.js";
import "./overrides/MsKeyboardEvents.js";
import "./overrides/TouchDevCaptions.js";

import "./run.js";
import "./cleanup.js";

import alpha00 from "../../data/alphabets/00-elder_futhark.json";
import alpha01 from "../../data/alphabets/01-anglo-saxon_futhorc.json";
import alpha02 from "../../data/alphabets/02-younger_futhark.json";
import alpha03 from "../../data/alphabets/03-medieval_runes.json";
import alpha04 from "../../data/alphabets/04-gothic_alphabet.json";

App.Constructor.enterAlphabets(
    alpha00,
    alpha01,
    alpha02,
    alpha03,
    alpha04,
);

import layout00 from "../../data/layouts/00-uni.json";
import layout01 from "../../data/layouts/01-da-no.json";
import layout02 from "../../data/layouts/02-de.json";
import layout03 from "../../data/layouts/03-fo.json";
import layout04 from "../../data/layouts/04-is.json";
import layout05 from "../../data/layouts/05-sv.json";

if (App.Dev.std) {
    App.Constructor.enterLayouts(
        layout00,
        layout01,
        layout02,
        layout03,
        layout04,
        layout05,
    );
}

window.addEventListener("load", App.run);
