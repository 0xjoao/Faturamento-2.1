import React, { useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { supabase } from './supabaseClient';

function createIcon(symbol) {
  return function Icon({ size = 18, className = '' }) {
    return (
      <span
        className={className}
        style={{
          fontSize: size,
          lineHeight: 1,
          width: size,
          height: size,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        {symbol}
      </span>
    );
  };
}

const BarChart3 = createIcon('📊');
const Database = createIcon('🗄️');
const FileText = createIcon('📄');
const Home = createIcon('🏠');
const Lock = createIcon('🔒');
const Plus = createIcon('➕');
const Printer = createIcon('🖨️');
const RefreshCw = createIcon('🔄');
const Save = createIcon('💾');
const Search = createIcon('🔎');
const Ship = createIcon('🚢');
const ShieldCheck = createIcon('✅');
const Users = createIcon('👥');
const ClipboardList = createIcon('📋');
const PackageCheck = createIcon('📦');
const Layers = createIcon('🧱');
const Download = createIcon('⬇️');
const Edit = createIcon('✏️');
const Trash = createIcon('🗑️');
const Eye = createIcon('👁️');
const Clock = createIcon('🕘');

function readStoredList(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    const parsed = saved ? JSON.parse(saved) : null;
    return Array.isArray(parsed) && parsed.length ? parsed : fallback;
  } catch {
    return fallback;
  }
}

var clientes = readStoredList('tbl_util_clientes', [
  'ADM',
  'ADM MISTA',
  'ADM PARCIAL',
  'VITERRA',
  'VITERRA PARCIAL',
  'BUNGE',
  'BUNGE MISTA',
  'BUNGE PARCIAL',
  'CARGILL',
  'AMAGGI',
  'HIDROVIAS',
  'A DEFINIR',
]);
clientes = Array.from(
  new Set(['ADM', 'ADM MISTA', 'BUNGE', 'BUNGE MISTA', ...clientes])
);
var terminais = readStoredList('tbl_util_terminais', [
  'F14',
  'F17',
  'F36',
  'MIRITITUBA',
]);
var produtos = readStoredList('tbl_util_produtos', [
  'MILHO',
  'SOJA',
  'FARELO',
  'A DEFINIR',
]);
var destinos = readStoredList('tbl_util_destinos', [
  'TGPM',
  'BAR',
  'STM',
  'CIANPORT',
  'ATEM',
  'CARGILL',
  'A DEFINIR',
]);
var origens = readStoredList('tbl_util_origens', [
  'SORRISO/MT',
  'MATUPA/MT',
  'LUCAS DO RIO VERDE/MT',
  'TAPURAH/MT',
  'SINOP/MT',
  'BRASNORTE',
  'IPIRANGA DO NORTE/MT',
  'ALTA FLORESTA/MT',
  'PARAGOMINAS/PA',
]);
var statusComboio = readStoredList('tbl_util_statusComboio', [
  'ATUAL',
  'EM ANDAMENTO',
  'FECHADO',
  'ARQUIVADO',
]);
var formacoesComboio = readStoredList('tbl_util_formacoesComboio', [
  '6',
  '9',
  '12',
  '20',
  '25',
]);
var statusBalsaOptions = readStoredList('tbl_util_statusBalsaOptions', [
  'VAZIA',
  'NOMEADA',
  'EM CARREGAMENTO',
  'CARREGADA',
  'AGUARDANDO FATURAMENTO',
  'FATURADA',
  'PENDENTE',
  'CANCELADA',
]);
const DEFAULT_BALSAS_CADASTRO = [
  'TBL 19 | XIX | 0298 | SW',
  'TBL 21 | XXI | 0288 | SW',
  'TBL 23 | XXIII | 0168 | SW',
  'TBL 25 | XXV | 0338 | SW',
  'TBL 27 | XXVII | 458 | RACKED',
  'TBL 35 | XXXV | 0408 | SW',
  'TBL 55 | LV | 0668 | SW',
  'TBL 81 | LXXXI | 898 | BOX',
  'TBL 107 | CVII | 1018 | PETROLEIRA',
  'TBL 119 | CXIX | 1108 | RACKED',
  'TBL 129 | CXXIX | 518 | CARRETEIRA',
  'TBL 131 | CXXXI | 1158 | CARRETEIRA',
  'TBL 135 | CXXXV | 1148 | CARRETEIRA',
  'TBL 137 | CXXXVII | 1168 | CARRETEIRA',
  'TBL 139 | CXXXIX | 1178 | CARRETEIRA',
  'TBL 141 | CXLI | 2038 | CARRETEIRA',
  'TBL 143 | CXLIII | 3078 | CARRETEIRA',
  'TBL 145 | CXLV | 2108 | CARRETEIRA',
  'TBL 147 | CXLVII | 2258 | CARRETEIRA',
  'TBL 149 | CXLIX | 1368 | CARRETEIRA',
  'TBL 151 | CLI | 1498 | CARRETEIRA',
  'TBL 157 | CLVII | 2378 | CARRETEIRA',
  'TBL 159 | CLIX | 2288 | CARRETEIRA',
  'TBL 161 | CLXI | 2528 | CARRETEIRA',
  'TBL 169 | CLXIX | 9148 | PETROLEIRA',
  'TBL 173 | CLXXIII | 3428 | RACKED',
  'TBL 177 | CLXXVII | 3488 | RACKED',
  'TBL 179 | CLXXIX | 3578 | BOX',
  'TBL 183 | CLXXXIII | 3988 | RACKED',
  'TBL 185 | CLXXXV | 4188 | RACKED',
  'TBL 187 | CLXXXVII | 4198 | BOX',
  'TBL 189 | CLXXXIX | 4238 | CARRETEIRA',
  'TBL 191 | CXCI | 4278 | CARRETEIRA',
  'TBL 193 | CXCIII | 4388 | RACKED',
  'TBL 195 | CXCV | 4538 | RACKED',
  'TBL 197 | CXCVII | 5368 | RACKED',
  'TBL 199 | CXCIX | 7028 | BOX',
  'TBL 201 | CCI | 6898 | BOX',
  'TBL 203 | CCIII | 6978 | BOX',
  'TBL 205 | CCV | 7008 | RACKED',
  'TBL 207 | CCVII | 7018 | RACKED',
  'TBL 209 | CCIX | 7038 | RACKED',
  'TBL 211 | CCXI | 7048 | RACKED',
  'TBL 213 | CCXIII | 7058 | RACKED',
  'TBL 215 | CCXV | 7068 | RACKED',
  'TBL 217 | CCXVII | 7078 | RACKED',
  'TBL 219 | CCXIX | 7088 | RACKED',
  'TBL 221 | CCXXI | 7108 | RACKED',
  'TBL 223 | CCXXIII | B128 | CARRETEIRA',
  'TBL 225 | CCXXV | B138 | RACKED',
  'TBL 227 | CCXXVII | 3818 | RACKED',
  'TBL 229 | CCXXIX | 4768 | RACKED',
  'TBL 231 | CCXXXI | 5698 | BOX',
  'TBL 233 | CCXXXIII | 5738 | BOX',
  'TBL 235 | CCXXXV | 5748 | BOX',
  'TBL 237 | CCXXXVII | 6378 | BOX',
  'TBL 239 | CCXXXIX | 9378 | BOX',
  'TBL 241 | CCXLI | 9388 | BOX',
  'TBL 243 | CCXLIII | 9478 | RACKED',
  'TBL 245 | CCXLV | 1698 | RACKED',
  'TBL 247 | CCXLVII | 1788 | RACKED',
  'TBL 249 | CCXLIX | 1798 | RACKED',
  'TBL 251 | CCLI | 1838 | RACKED',
  'TBL 253 | CCLIII | 1858 | RACKED',
  'TBL 255 | CCLV | 4778 | BOX',
  'TBL 257 | CCLVII | 4788 | RACKED',
  'TBL 259 | CCLIX | 4798 | RACKED',
  'TBL 261 | CCLXI | 4978 | BOX',
  'TBL 263 | CCLXIII | 7258 | RACKED',
  'TBL 265 | CCLXV | 7228 | RACKED',
  'TBL 267 | CCLXVII | 7238 | BOX',
  'TBL 269 | CCLXIX | 7248 | RACKED',
  'TBL 271 | CCLXXI | 7268 | RACKED',
  'TBL 273 | CCLXXIII | 7288 | BOX',
  'TBL 275 | CCLXXV | 7518 | RACKED',
  'TBL 277 | CCLXXVII | 7638 | RACKED',
  'TBL 279 | CCLXXIX | 7678 | BOX',
  'TBL 281 | CCLXXXI | 7848 | RACKED',
  'TBL 283 | CCLXXXIII | 7878 | RACKED',
  'TBL 285 | CCLXXXV | 7908 | BOX',
  'TBL 287 | CCLXXXVII | 7918 | RACKED',
  'TBL 289 | CCLXXXIX | B178 | RACKED',
  'TBL 291 | CCXCI | B148 | BOX',
  'TBL 293 | CCXCIII | B188 | RACKED',
  'TBL 295 | CCXCV | B158 | RACKED',
  'TBL 297 | CCXCVII | B168 | BOX',
  'TBL 299 | CCXCIX | 7298 | BOIADEIRA',
  'TBL 301 | CCCI | B198 | RACKED',
  'TBL 303 | CCCIII | B208 | RACKED',
  'TBL 305 | CCCV | B218 | RACKED',
  'TBL 307 | CCCVII | B228 | RACKED',
  'TBL 309 | CCCIX | B238 | RACKED',
  'TBL 311 | CCCXI | B248 | RACKED',
  'TBL 313 | CCCXIII | B258 | RACKED',
  'TBL 315 | CCCXV | B268 | RACKED',
  'TBL 317 | CCCXVII | B278 | BOX',
  'TBL 319 | CCCXIX | B288 | BOX',
  'TBL 321 | CCCXXI | B298 | BOX',
  'TBL 323 | CCCXXIII | B348 | BOX',
  'TBL 325 | CCCXXV | B578 | RACKED',
  'TBL 327 | CCCXXVII | B518 | RACKED',
  'TBL 329 | CCCXXIX | B398 | BOX',
  'TBL 331 | CCCXXXI | B368 | RACKED',
  'TBL 333 | CCCXXXIII | B548 | RACKED',
  'TBL 335 | CCCXXXV | B438 | BOX',
  'TBL 337 | CCCXXXVII | B318 | RACKED',
  'TBL 339 | CCCXXXIX | B308 | RACKED',
  'TBL 341 | CCCXLI | B448 | BOX',
  'TBL 343 | CCCXLIII | B328 | RACKED',
  'TBL 345 | CCCXLV | B408 | RACKED',
  'TBL 347 | CCCXLVII | B458 | BOX',
  'TBL 349 | CCCXLIX | B378 | RACKED',
  'TBL 351 | CCCLI | B418 | RACKED',
  'TBL 353 | CCCLIII | B488 | BOX',
  'TBL 355 | CCCLV | B468 | RACKED',
  'TBL 357 | CCCLVII | B588 | RACKED',
  'TBL 359 | CCCLIX | B428 | BOX',
  'TBL 361 | CCCLXI | B618 | RACKED',
  'TBL 363 | CCCLXIII | B628 | RACKED',
  'TBL 365 | CCCLXV | B478 | BOX',
  'TBL 367 | CCCLXVII | B528 | RACKED',
  'TBL 369 | CCCLXIX | B558 | RACKED',
  'TBL 371 | CCCLXXI | B538 | BOX',
  'TBL 373 | CCCLXXIII | B598 | RACKED',
  'TBL 375 | CCCLXXV | B338 | RACKED',
  'TBL 377 | CCCLXXVII | B568 | BOX',
  'TBL 379 | CCCLXXIX | B358 | RACKED',
  'TBL 381 | CCCLXXXI | B388 | RACKED',
  'TBL 383 | CCCLXXXIII | B498 | BOX',
  'TBL 385 | CCCLXXXV | B658 | RACKED',
  'TBL 387 | CCCLXXXVII | B638 | RACKED',
  'TBL 389 | CCCLXXXIX | B608 | RACKED',
  'TBL 391 | CCCXCI | B668 | RACKED',
  'TBL 393 | CCCXCIII | B678 | RACKED',
  'TBL 395 | CCCXCV | B748 | RACKED',
  'TBL 397 | CCCXCVII | B728 | RACKED',
  'TBL 399 | CCCXCIX | B738 | RACKED',
  'TBL 401 | CDI | B758 | RACKED',
  'TBL 403 | CDIII | B768 | RACKED',
  'TBL 405 | CDV | B778 | RACKED',
  'TBL 407 | CDVII | B788 | RACKED',
  'TBL 409 | CDIX | B798 | RACKED',
  'TBL 411 | CDXI | B848 | RACKED',
  'TBL 413 | CDXIII | B858 | RACKED',
  'TBL 415 | CDXV | B868 | RACKED',
  'TBL 417 | CDXVII | B878 | RACKED',
  'TBL 419 | CDXIX | B888 | RACKED',
  'TBL 421 | CDXXI | B898 | RACKED',
  'TBL 423 | CDXXIII | B908 | RACKED',
  'TBL 425 | CDXXV | B918 | RACKED',
  'TBL 427 | CDXXVII | B948 | RACKED',
  'TBL 429 | CDXXIX | B958 | RACKED',
  'TBL 431 | CDXXXI | B968 | RACKED',
  'TBL 433 | CDXXXIII | B978 | BOX',
  'TBL 435 | CDXXXV | B998 | RACKED',
  'TBL 437 | CDXXXVII | B988 | BOX',
  'TBL 439 | CDXXXIX | B008 | RACKED',
  'TBL 441 | CDXLI | B018 | RACKED',
  'TBL 443 | CDXLIII | B038 | RACKED',
  'TBL 445 | CDXLV | B028 | RACKED',
  'TBL 447 | CDXLVII | B108 | RACKED',
  'TBL 449 | CDXLIX | B048 | RACKED',
  'TBL 451 | CDLI | B648 | BOX',
  'TBL 453 | CDLIII | B688 | BOX',
  'TBL 455 | CDLV | B698 | BOX',
  'TBL 457 | CDLVII | B708 | BOX',
  'TBL 459 | CDLIX | B718 | BOX',
  'TBL 461 | CDLXI | B808 | BOX',
  'TBL 463 | CDLXIII | B818 | BOX',
  'TBL 465 | CDLXV | B828 | BOX',
  'TBL 467 | CDLXVII | B838 | BOX',
  'TBL 469 | CDLXIX | B928 | BOX',
  'TBL 471 | CDLXXI | B938 | BOX',
  'TBL 473 | CDLXXIII | B116 | RACKED',
  'TBL 475 | CDLXXV | B118 | RACKED',
  'TBL 477 | CDLXXVII | B120 | RACKED',
  'TBL 479 | CDLXXIX | B124 | BOX',
  'TBL 481 | CDLXXXI | B126 | RACKED',
  'TBL 483 | CDLXXXIII | B130 | BOX',
  'TBL 485 | CDLXXXV | B134 | RACKED',
  'TBL 487 | CDLXXXVII | B136 | RACKED',
  'TBL 489 | CDLXXXIX | B058 | RACKED',
  'TBL 491 | CDXCI | B068 | RACKED',
  'TBL 493 | CDXCIII | B078 | RACKED',
  'TBL 495 | CDXCV | B088 | RACKED',
  'TBL 497 | CDXCVII | B098 | RACKED',
  'TBL 499 | CDXCIX | B006 | RACKED',
  'TBL 501 | DI | B146 | RACKED',
  'TBL 503 | DIII | B276 | RACKED',
  'TBL 505 | DV | B286 | RACKED',
  'TBL 507 | DVII | B296 | RACKED',
  'TBL 509 | DIX | B306 | RACKED',
  'TBL 511 | DXI | B316 | RACKED',
  'TBL 513 | DXIII | B326 | RACKED',
  'TBL 515 | DXV | B336 | RACKED',
  'TBL 517 | DXVII | B346 | RACKED',
  'TBL 519 | DXIX | B356 | RACKED',
  'TBL 521 | DXXI | B366 | RACKED',
  'TBL 523 | DXXIII | B376 | RACKED',
  'TBL 525 | DXXV | B386 | RACKED',
  'TBL 527 | DXXVII | B396 | RACKED',
  'TBL 529 | DXXIX | B436 | RACKED',
  'TBL 531 | DXXXI | B446 | RACKED',
  'TBL 533 | DXXXIII | B456 | RACKED',
  'TBL 535 | DXXXV | B476 | BOX',
  'TBL 537 | DXXXVII | B536 | BOX',
  'TBL 539 | DXXXIX | B160 | RACKED',
  'TBL 541 | DXLI | B404 | BOX',
  'TBL 543 | DXLIII | B417 | BOX',
  'TBL 545 | DXLV | B405 | BOX',
  'TBL 547 | DXLVII | B419 | BOX',
  'TBL 549 | DXLIX | B407 | BOX',
  'TBL 551 | DLI | B424 | BOX',
  'TBL 553 | DLIII | B414 | BOX',
  'TBL 555 | DLV | B410 | BOX',
  'TBL 557 | DLVII | B415 | BOX',
  'TBL 559 | DLIX | B170 | BOX',
  'TBL 561 | DLXI | B180 | RACKED',
  'TBL 563 | DLXIII | B210 | BOX',
  'TBL 565 | DLXV | B240 | BOX',
  'TBL 567 | DLXVII | B250 | BOX',
  'TBL 569 | DLXIX | B260 | BOX',
  'TBL 571 | DLXXI | B270 | BOX',
  'TBL 573 | DLXXIII | B280 | BOX',
  'TBL 575 | DLXXV | B290 | BOX',
  'TBL 577 | DLXXVII | B310 | BOX',
  'TBL 579 | DLXXIX | B320 | BOX',
  'TBL 581 | DLXXXI | B169 | BOX',
  'TBL 583 | DLXXXIII | B184 | BOX',
  'TBL 585 | DLXXXV | B185 | BOX',
  'TBL 587 | DLXXXVII | B680 | BOX',
  'TBL 589 | DLXXXIX | B760 | BOX',
  'TBL 591 | DXCI | B762 | BOX',
  'TBL 593 | DXCIII | B584 | BOX',
  'TBL 595 | DXCV | B780 | BOX',
  'TBL 597 | DXCVII | B782 | BOX',
  'TBL 599 | DXCIX | B784 | BOX',
  'TBL 601 | DCI | B787 | BOX',
  'TBL 603 | DCIII | B790 | BOX',
  'TBL 605 | DCV | B785 | BOX',
  'TBL 607 | DCVII | B810 | BOX',
  'TBL 609 | DCIX | B820 | BOX',
  'TBL 611 | DCXI | B420 | TRIGO',
  'TBL 613 | DCXIII | B550 | TRIGO',
  'TBL 615 | DCXV | B730 | BOX',
  'TBL 617 | DCXVII | B740 | BOX',
  'TBL 619 | DCXIX | B750 | BOX',
  'TBL 621 | DCXXI | B830 | BOX',
  'TBL 623 | DCXXIII | B840 | BOX',
  'TBL 625 | DCXXV | B850 | BOX',
  'TBL 627 | DCXXVII | B860 | BOX',
  'TBL 629 | DCXXIX | B880 | BOX',
  'TBL 631 | DCXXXI | B884 | BOX',
  'TBL 633 | DCXXXIII | B885 | BOX',
  'TBL 635 | DCXXXV | B887 | BOX',
  'TBL 637 | DCXXXVII | B837 | BOX',
  'TBL 639 | DCXXXIX | B824 | BOX',
  'TBL 641 | DCXLI | B825 | BOX',
  'TBL 643 | DCXLIII | B827 | BOX',
  'TBL 645 | DCXLV | B829 | BOX',
  'TBL 647 | DCXLVII | B845 | BOX',
  'TBL 649 | DCXLIX | B844 | BOX',
  'TBL 651 | DCLI | B847 | BOX',
  'TBL 653 | DCLIII | B839 | BOX',
  'TBL 655 | DCLV | B849 | BOX',
  'TBL 657 | DCLVII | B854 | BOX',
  'TBL 659 | DCLIX | B934 | BOX',
  'TBL 661 | DCLXI | B164 | BOX',
  'TBL 663 | DCLXIII | B174 | BOX',
  'TBL 665 | DCLXV | B144 | BOX',
  'TBL 667 | DCLXVII | B145 | BOX',
  'TBL 669 | DCLXIX | B154 | BOX',
  'TBL 671 | DCLXXI | B149 | BOX',
  'TBL 673 | DCLXXIII | B155 | BOX',
  'TBL 675 | DCLXXV | B159 | BOX',
  'TBL 677 | DCLXXVII | B165 | BOX',
  'TBL 679 | DCLXXIX | B175 | BOX',
  'TBL 681 | DCLXXXI | B179 | BOX',
  'TBL 683 | DCLXXXIII | B295 | BOX',
  'TBL 685 | DCLXXXV | B297 | BOX',
  'TBL 687 | DCLXXXVII | B299 | BOX',
  'TBL 689 | DCLXXXIX | C035 | BOX',
  'TBL 691 | DCXCI | C037 | BOX',
  'TBL 693 | DCXCIII | C043 | BOX',
  'TBL 695 | DCXCV | C039 | BOX',
  'TBL 697 | DCXCVII | C041 | BOX',
  'TBL 699 | DCXCIX | C045 | BOX',
  'TBL 701 | DCCI | C047 | BOX',
  'TBL 703 | DCCIII | C050 | BOX',
  'TBL 711 | DCCXI | P005 | BOX',
  'TBL 713 | DCCXIII | C061 | BOX',
  'TBL 715 | DCCXV | C063 | BOX',
  'TBL 723 | DCCXXIII | P007 | BOX',
  'TBL 735 | DCCXXXV | 0E08 | BOX',
  'TBL 741 | DCCXLI | OE10 | BOX',
  'TBL 745 | DCCXLV | 0E11 | BOX',
  'TBL 745 | DCCXLV | 0000 | GRÃO',
  'TBL 757 | DCCLVII | 0000 | BOX',
  'BH001 | 001 | B046 | RACKED',
  'BH003 | 003 | B056 | RACKED',
  'BH005 | 005 | B066 | RACKED',
  'BH007 | 007 | B076 | RACKED',
  'BH009 | 009 | B086 | RACKED',
  'BH011 | 011 | B096 | RACKED',
  'BH013 | 013 | B106 | RACKED',
  'BH015 | 015 | B156 | RACKED',
  'BH017 | 017 | B166 | RACKED',
  'BH019 | 019 | B176 | RACKED',
  'BH021 | 021 | B186 | RACKED',
  'BH023 | 023 | B196 | RACKED',
  'BH025 | 025 | B206 | RACKED',
  'BH027 | 027 | B216 | RACKED',
  'BH029 | 029 | B226 | BOX',
  'BH031 | 031 | B236 | BOX',
  'BH033 | 033 | B246 | BOX',
  'BH035 | 035 | B256 | BOX',
  'BH037 | 037 | B266 | BOX',
  'BH041 | 041 | B406 | CARRETEIRA',
  'BH047 | 047 | B416 | CARRETEIRA',
  'BH049 | 049 | B766 | RACKED',
  'BH051 | 051 | B686 | RACKED',
  'BH053 | 053 | B836 | RACKED',
  'BH055 | 055 | B936 | BOX',
  'BH057 | 057 | B140 | BOX',
  'BH059 | 059 | B816 | BOX',
  'BH061 | 061 | B946 | RACKED',
  'BH063 | 063 | B796 | BOX',
  'BH065 | 065 | B826 | BOX',
  'BH067 | 067 | B716 | RACKED',
  'BH069 | 069 | B466 | RACKED',
  'BH071 | 071 | B786 | RACKED',
  'BH073 | 073 | B846 | BOX',
  'BH075 | 075 | B866 | RACKED',
  'BH077 | 077 | B746 | RACKED',
  'BH079 | 079 | B726 | RACKED',
  'BH081 | 081 | B856 | BOX',
  'BH083 | 083 | B150 | BOX',
  'BH085 | 085 | B426 | CARRETEIRA',
  'BH087 | 087 | B614 | CARRETEIRA',
  'BH089 | 089 | B646 | RACKED',
  'BH091 | 091 | B676 | RACKED',
  'BH093 | 093 | B736 | RACKED',
  'BH095 | 095 | B110 | BOX',
  'BH097 | 097 | B619 | CARRETEIRA',
  'BH099 | 099 | B776 | RACKED',
  'BH101 | 101 | B779 | RACKED',
  'BH103 | 103 | B789 | BOX',
  'BNV001 | 001 | B520 | RACKED',
  'BNV003 | 003 | B834 | BOX',
  'BNV005 | 005 | B864 | BOX',
  'BNV007 | 007 | C051 | BOX',
  'TBL DCCXLI | XLI | C095 | BOX',
  'M001 | 001 | B486 | RACKED',
  'M003 | 003 | B496 | RACKED',
  'M005 | 005 | B546 | RACKED',
  'M007 | 007 | B566 | RACKED',
  'M009 | 009 | B556 | RACKED',
  'M011 | 011 | B576 | RACKED',
  'M013 | 013 | B586 | RACKED',
  'M015 | 015 | B606 | RACKED',
  'M017 | 017 | B596 | RACKED',
  'M019 | 019 | B656 | RACKED',
  'M021 | 021 | B666 | RACKED',
  'M023 | 023 | B696 | RACKED',
  'M025 | 025 | B706 | BOX',
  'M027 | 027 | B756 | BOX',
  'M029 | 029 | B886 | BOX',
  'M031 | 031 | B764 | RACKED',
  'M033 | 033 | B765 | RACKED',
  'M035 | 035 | B770 | RACKED',
  'M037 | 037 | B767 | RACKED',
  'M039 | 039 | B772 | RACKED',
  'M041 | 041 | B769 | RACKED',
  'M043 | 043 | B774 | RACKED',
  'M045 | 045 | B775 | RACKED',
  'M047 | 047 | B777 | RACKED',
];
var balsasCadastro = readStoredList('tbl_util_balsas', DEFAULT_BALSAS_CADASTRO);
const DEFAULT_EMPURRADORES_CADASTRO = [
  'A DEFINIR | NIR | A DEFINIR',
  '42 | XLII | 0549',
  '48 | XLVIII | 0569',
  '50 | L | 0659',
  '56 | LVI | 0679',
  '58 | LVIII | 0689',
  '64 | LXIV | 0769',
  '100 | C | 6489',
  '102 | CII | 6529',
  '104 | CIV | 6869',
  '106 | CVI | 6889',
  '114 | CXIV | 4199',
  '116 | CXVI | 5709',
  '122 | CXXII | 7019',
  '126 | CXXVI | 7039',
  '126 | CXXVI | 4365',
  '128 | CXXVIII | 7049',
  '130 | CXXX | 7059',
  '132 | CXXXII | 7069',
  '136 | CXXXVI | 7109',
  '138 | CXXXVIII | 7119',
  '142 | CXLII | 7130',
  '144 | CXLIV | 7149',
  '146 | CXLVI | 7159',
  '148 | CXLVIII | 7169',
  '150 | CL | 7179',
];
var empurradoresCadastro = readStoredList(
  'tbl_util_empurradores',
  DEFAULT_EMPURRADORES_CADASTRO
);
var APP_VERSION = 'v2.3';

// MODO SUPABASE REAL:
// Este arquivo usa o cliente configurado em ./supabaseClient.
const LOCAL_PREVIEW_MODE = false;

function buildDemoComboio25() {
  const balsas = [
    {
      codigo: 'TBL 515',
      romano: 'DXV',
      arabico: 515,
      interno: 'B336',
      tipoBalsa: 'RACKED',
    },
    {
      codigo: 'TBL 315',
      romano: 'CCCXV',
      arabico: 315,
      interno: 'B268',
      tipoBalsa: 'RACKED',
    },
    {
      codigo: 'BH021',
      romano: '021',
      arabico: 21,
      interno: 'B186',
      tipoBalsa: 'RACKED',
    },
    {
      codigo: 'TBL 657',
      romano: 'DCLVII',
      arabico: 657,
      interno: 'B854',
      tipoBalsa: 'BOX',
    },
    {
      codigo: 'TBL 267',
      romano: 'CCLXVII',
      arabico: 267,
      interno: '7238',
      tipoBalsa: 'BOX',
    },
    {
      codigo: 'TBL 411',
      romano: 'CDXI',
      arabico: 411,
      interno: 'B848',
      tipoBalsa: 'RACKED',
    },
    {
      codigo: 'TBL 711',
      romano: 'DCCXI',
      arabico: 711,
      interno: 'P005',
      tipoBalsa: 'BOX',
    },
    {
      codigo: 'TBL 503',
      romano: 'DIII',
      arabico: 503,
      interno: 'B276',
      tipoBalsa: 'RACKED',
    },
    {
      codigo: 'TBL 541',
      romano: 'DXLI',
      arabico: 541,
      interno: 'B404',
      tipoBalsa: 'BOX',
    },
    {
      codigo: 'TBL 551',
      romano: 'DLI',
      arabico: 551,
      interno: 'B424',
      tipoBalsa: 'BOX',
    },
    {
      codigo: 'TBL 185',
      romano: 'CLXXXV',
      arabico: 185,
      interno: '4188',
      tipoBalsa: 'RACKED',
    },
    {
      codigo: 'TBL 261',
      romano: 'CCLXI',
      arabico: 261,
      interno: '4978',
      tipoBalsa: 'BOX',
    },
    {
      codigo: 'TBL 317',
      romano: 'CCCXVII',
      arabico: 317,
      interno: 'B278',
      tipoBalsa: 'BOX',
    },
    {
      codigo: 'TBL 331',
      romano: 'CCCXXXI',
      arabico: 331,
      interno: 'B368',
      tipoBalsa: 'RACKED',
    },
    {
      codigo: 'TBL 431',
      romano: 'CDXXXI',
      arabico: 431,
      interno: 'B968',
      tipoBalsa: 'RACKED',
    },
    {
      codigo: 'TBL 531',
      romano: 'DXXXI',
      arabico: 531,
      interno: 'B446',
      tipoBalsa: 'RACKED',
    },
    {
      codigo: 'TBL 577',
      romano: 'DLXXVII',
      arabico: 577,
      interno: 'B310',
      tipoBalsa: 'BOX',
    },
    {
      codigo: 'TBL 631',
      romano: 'DCXXXI',
      arabico: 631,
      interno: 'B884',
      tipoBalsa: 'BOX',
    },
    {
      codigo: 'BH031',
      romano: '031',
      arabico: 31,
      interno: 'B236',
      tipoBalsa: 'BOX',
    },
    {
      codigo: 'M031',
      romano: '031',
      arabico: 31,
      interno: 'B764',
      tipoBalsa: 'RACKED',
    },
    {
      codigo: 'TBL 353',
      romano: 'CCCLIII',
      arabico: 353,
      interno: 'B488',
      tipoBalsa: 'BOX',
    },
    {
      codigo: 'TBL 379',
      romano: 'CCCLXXIX',
      arabico: 379,
      interno: 'B358',
      tipoBalsa: 'RACKED',
    },
    {
      codigo: 'TBL 433',
      romano: 'CDXXXIII',
      arabico: 433,
      interno: 'B978',
      tipoBalsa: 'BOX',
    },
    {
      codigo: 'TBL 499',
      romano: 'CDXCIX',
      arabico: 499,
      interno: 'B006',
      tipoBalsa: 'RACKED',
    },
    {
      codigo: 'TBL 621',
      romano: 'DCXXI',
      arabico: 621,
      interno: 'B830',
      tipoBalsa: 'BOX',
    },
  ];

  const pesos = [
    1777480, 1689580, 1645470, 1852500, 1787850, 1749630, 1804120, 1698760,
    1722440, 1815930, 1763210, 1709880, 1834760, 1678120, 1796650, 1752390,
    1821040, 1715560, 1669040, 1842300, 1738840, 1781120, 1694320, 1817760,
    1742210,
  ];
  const origensBase = [
    'SORRISO/MT',
    'MATUPA/MT',
    'LUCAS DO RIO VERDE/MT',
    'TAPURAH/MT',
    'SINOP/MT',
    'BRASNORTE',
    'IPIRANGA DO NORTE/MT',
    'ALTA FLORESTA/MT',
    'PARAGOMINAS/PA',
  ];
  const faturistas = ['João', 'Magno', 'Fernando', 'Luiz', 'Mikael'];

  return balsas.map((balsa, index) => {
    const seq = index + 1;
    const pos = getPositionFromSeq(seq, '25');
    const cliente = seq <= 13 ? 'ADM' : 'BUNGE';
    const baseDoc = 24500 + seq * 10;
    const baseLacre = 610000 + seq * 10;
    const origemA = origensBase[index % origensBase.length];
    const origemB = origensBase[(index + 3) % origensBase.length];
    const origemC = origensBase[(index + 5) % origensBase.length];

    return {
      id: `DEMO25_${String(seq).padStart(2, '0')}`,
      comboio: '72',
      empurrador: '128 - 7049',
      vistoria: '45-001036',
      fimViagem: '2025-11-10T18:30',
      saidaMir: '2025-11-10T05:55',
      statusComboio: 'ATUAL',
      formacaoComboio: '25',
      linhaComboio: pos.linha,
      fileiraComboio: pos.fileira,
      posicaoNautica: getPosicaoNautica(pos.linha, pos.fileira, '25'),
      data: `2025-11-${String(4 + (index % 6)).padStart(2, '0')}`,
      controle: String(15000 + seq),
      osHidroviaria: `OS-75${String(200 + seq)}`,
      tipo: 'CARREG.',
      seq,
      romano: balsa.romano,
      arabico: balsa.arabico,
      codigo: balsa.codigo,
      codigoInternoBalsa: balsa.interno,
      tipoBalsa: balsa.tipoBalsa,
      peso: pesos[index],
      produto: index % 5 === 0 ? 'SOJA' : 'MILHO',
      cliente,
      nfs: `G9-${baseDoc}-G9-${baseDoc + 1}-G9-${baseDoc + 2}-G9-${
        baseDoc + 3
      }`,
      destino: cliente === 'ADM' ? 'TGPM' : 'BAR',
      mdf: `${22000 + seq}-${22100 + seq}`,
      terminal: index % 4 === 0 ? 'F36' : index % 3 === 0 ? 'F14' : 'F17',
      faturista: faturistas[index % faturistas.length],
      qtdNfe: 30 + (index % 12),
      origem: `${origemA}, ${origemB}, ${origemC}`,
      status: 'SALVO',
      statusBalsa: 'FATURADA',
      lacres: `${baseLacre}-${baseLacre + 5}`,
    };
  });
}

const initialRows = buildDemoComboio25();
const initialRowsOld = [
  {
    id: 'L1056',
    comboio: '72',
    empurrador: '128 - 7049',
    vistoria: '45-001036',
    saidaMir: '2025-11-10T05:55',
    data: '2025-11-08',
    controle: '15006',
    osHidroviaria: '',
    tipo: 'CARREG.',
    seq: 1,
    romano: 'DXV',
    arabico: 515,
    codigo: 'TBL 515',
    peso: 1777480,
    produto: 'MILHO',
    cliente: 'ADM',
    nfs: '58839-58840-58841-58842-58843-58844',
    destino: 'TGPM',
    mdf: '21842-21843-21844-21845',
    terminal: 'F17',
    faturista: 'Magno',
    qtdNfe: 39,
    origem: 'IPIRANGA DO NORTE/MT, SORRISO/MT, SINOP/MT, PARAGOMINAS/PA',
    status: 'SALVO',
    statusBalsa: 'FATURADA',
    lacres: '58881 / 58882 / 58883',
  },
  {
    id: 'L1055',
    comboio: '72',
    empurrador: '128 - 7049',
    vistoria: '45-001036',
    saidaMir: '2025-11-10T05:55',
    data: '2025-11-04',
    controle: '14981',
    osHidroviaria: '',
    tipo: 'CARREG.',
    seq: 2,
    romano: 'CCCXV',
    arabico: 315,
    codigo: 'TBL 315',
    peso: 1689580,
    produto: 'MILHO',
    cliente: 'ADM',
    nfs: '58833-58838',
    destino: 'TGPM',
    mdf: '21812-21813-21814',
    terminal: 'F17',
    faturista: 'Magno',
    qtdNfe: 35,
    origem: 'IPIRANGA DO NORTE/MT, SORRISO/MT, SINOP/MT',
    status: 'SALVO',
    statusBalsa: 'FATURADA',
    lacres: '58884 / 58885 / 58886',
  },
  {
    id: 'L1054',
    comboio: '72',
    empurrador: '128 - 7049',
    vistoria: '45-001036',
    saidaMir: '2025-11-10T05:55',
    data: '2025-11-05',
    controle: '14985',
    osHidroviaria: '',
    tipo: 'CARREG.',
    seq: 3,
    romano: 'BH021',
    arabico: 21,
    codigo: 'BH 021',
    peso: 1645470,
    produto: 'MILHO',
    cliente: 'ADM',
    nfs: '58827-58832',
    destino: 'TGPM',
    mdf: '21819-21820-21821-21822',
    terminal: 'F17',
    faturista: 'Fernando',
    qtdNfe: 35,
    origem: 'IPIRANGA DO NORTE/MT, SORRISO/MT, SINOP/MT, PARAGOMINAS/PA',
    status: 'SALVO',
    statusBalsa: 'FATURADA',
    lacres: '59237 / 59240 / 59399',
  },
  {
    id: 'L1057',
    comboio: '72',
    empurrador: '128 - 7049',
    vistoria: '45-001036',
    saidaMir: '2025-11-10T05:55',
    data: '2025-11-08',
    controle: '15005',
    osHidroviaria: '',
    tipo: 'CARREG.',
    seq: 4,
    romano: 'DCLVII',
    arabico: 657,
    codigo: 'TBL 657',
    peso: 1852500,
    produto: 'MILHO',
    cliente: 'ADM',
    nfs: '59887-59888-59889-59890-59901-59902',
    destino: 'TGPM',
    mdf: '21830-21831-21832-21833',
    terminal: 'F17',
    faturista: 'Luiz',
    qtdNfe: 40,
    origem: 'IPIRANGA DO NORTE/MT, SORRISO/MT, SINOP/MT, PARAGOMINAS/PA',
    status: 'SALVO',
    statusBalsa: 'FATURADA',
    lacres: '59400 / 59401 / 59402',
  },
  {
    id: 'L1059',
    comboio: '72',
    empurrador: '128 - 7049',
    vistoria: '45-001036',
    saidaMir: '2025-11-10T05:55',
    data: '2025-11-08',
    controle: '15007',
    osHidroviaria: '',
    tipo: 'CARREG.',
    seq: 5,
    romano: 'CCLXVII',
    arabico: 267,
    codigo: 'TBL 267',
    peso: 1787850,
    produto: 'MILHO',
    cliente: 'ADM',
    nfs: '58851-58856',
    destino: 'TGPM',
    mdf: '21834-21835-21836',
    terminal: 'F36',
    faturista: 'Luiz',
    qtdNfe: 37,
    origem: 'IPIRANGA DO NORTE/MT, SORRISO/MT, SINOP/MT',
    status: 'SALVO',
    statusBalsa: 'FATURADA',
    lacres: '59821 / 59822 / 59823',
  },
  {
    id: 'L1041',
    comboio: '71',
    empurrador: '126 - 7047',
    vistoria: '45-001021',
    saidaMir: '2025-10-28T18:20',
    data: '2025-10-27',
    controle: '14890',
    osHidroviaria: '',
    tipo: 'CARREG.',
    seq: 1,
    romano: 'CDXI',
    arabico: 411,
    codigo: 'TBL 411',
    peso: 1769000,
    produto: 'SOJA',
    cliente: 'BUNGE',
    nfs: '57710-57711-57712',
    destino: 'BAR',
    mdf: '21701-21702',
    terminal: 'F14',
    faturista: 'João',
    qtdNfe: 33,
    origem: 'SORRISO/MT, SINOP/MT',
    status: 'SALVO',
    statusBalsa: 'FATURADA',
    lacres: '55120 / 55121 / 55122',
  },
  {
    id: 'L1042',
    comboio: '71',
    empurrador: '126 - 7047',
    vistoria: '45-001021',
    saidaMir: '2025-10-28T18:20',
    data: '2025-10-27',
    controle: '14891',
    osHidroviaria: '',
    tipo: 'CARREG.',
    seq: 2,
    romano: 'DCCXI',
    arabico: 711,
    codigo: 'TBL 711',
    peso: 1804000,
    produto: 'SOJA',
    cliente: 'BUNGE',
    nfs: '57713-57714-57715',
    destino: 'BAR',
    mdf: '21703-21704',
    terminal: 'F14',
    faturista: 'João',
    qtdNfe: 34,
    origem: 'SORRISO/MT, SINOP/MT',
    status: 'SALVO',
    statusBalsa: 'FATURADA',
    lacres: '55123 / 55124 / 55125',
  },
];

function formatWeight(value) {
  return Number(value || 0).toLocaleString('pt-BR');
}

function inferFormacao(totalBalsas) {
  const n = Number(totalBalsas) || 0;
  if (n <= 6) return '6';
  if (n <= 9) return '9';
  if (n <= 12) return '12';
  if (n <= 20) return '20';
  return '25';
}

function getGridDimensions(formacao) {
  const total = Number(formacao) || 25;
  const map = {
    6: { linhas: 2, fileiras: 3 },
    9: { linhas: 3, fileiras: 3 },
    12: { linhas: 3, fileiras: 4 },
    20: { linhas: 5, fileiras: 4 },
    25: { linhas: 5, fileiras: 5 },
  };
  return map[total] || map[25];
}

function getSeqFromPosition(linha, fileira, formacao) {
  const { fileiras } = getGridDimensions(formacao);
  return ((Number(linha) || 1) - 1) * fileiras + (Number(fileira) || 1);
}

function getPositionFromSeq(seq, formacao) {
  const { fileiras } = getGridDimensions(formacao);
  const pos = Math.max(1, Number(seq) || 1);
  return {
    linha: Math.ceil(pos / fileiras),
    fileira: ((pos - 1) % fileiras) + 1,
  };
}

function getPosicaoNautica(linha, fileira, formacao) {
  const { linhas, fileiras } = getGridDimensions(formacao);
  const l = Number(linha) || 1;
  const f = Number(fileira) || 1;

  let vertical = 'Centro';
  let horizontal = 'Centro';

  if (l === 1) vertical = 'Proa';
  else if (l === linhas) vertical = 'Popa';

  if (f === 1) horizontal = 'Bombordo';
  else if (f === fileiras) horizontal = 'Boreste';

  if (vertical === 'Centro' && horizontal === 'Centro') return 'Centro';
  if (vertical === 'Centro') return `Centro ${horizontal}`;
  if (horizontal === 'Centro') return `${vertical} Centro`;
  return `${vertical} ${horizontal}`;
}

function getPositionKey(linha, fileira) {
  return `${Number(linha) || 1}-${Number(fileira) || 1}`;
}

function dateBR(value) {
  if (!value) return '';
  const [y, m, d] = String(value).slice(0, 10).split('-');
  return d && m && y ? `${d}/${m}/${y}` : value;
}

function datetimeBR(value) {
  if (!value) return '';
  try {
    return new Date(value).toLocaleString('pt-BR');
  } catch {
    return value;
  }
}

function parseBalsaCadastroItem(item) {
  const text = String(item || '').trim();
  if (!text) return null;
  const parts = text
    .split('|')
    .map((p) => p.trim())
    .filter(Boolean);
  const codigo = parts[0] || text; // Ex.: TBL 515 ou BH 021
  const romano = parts[1] || ''; // Ex.: DXV
  const codigoInterno = parts[2] || ''; // Ex.: B336
  const tipo = parts[3] || ''; // Ex.: RACKED ou BOX
  const labelParts = [codigo, romano, codigoInterno, tipo].filter(Boolean);
  return { codigo, romano, codigoInterno, tipo, label: labelParts.join(' · ') };
}

function getBalsaCadastroList() {
  return balsasCadastro.map(parseBalsaCadastroItem).filter(Boolean);
}

function normalizeSearchText(value) {
  return String(value || '')
    .trim()
    .toUpperCase()
    .split(' ')
    .join('')
    .split('.')
    .join('')
    .split('-')
    .join('')
    .split('_')
    .join('')
    .split('/')
    .join('');
}

function findBalsaCadastro(value) {
  const search = String(value || '')
    .trim()
    .toUpperCase();
  const compactSearch = normalizeSearchText(value);
  if (!search) return null;
  return (
    getBalsaCadastroList().find((item) => {
      const campos = [
        item.codigo,
        item.romano,
        item.codigoInterno,
        item.tipo,
        item.label,
      ].map((x) => String(x || '').toUpperCase());
      return campos.some((campo) => {
        const compactCampo = normalizeSearchText(campo);
        return (
          campo === search ||
          campo.includes(search) ||
          compactCampo === compactSearch ||
          compactCampo.includes(compactSearch)
        );
      });
    }) || null
  );
}

function findBalsaCadastroExact(value) {
  const compactSearch = normalizeSearchText(value);
  if (!compactSearch) return null;
  return (
    getBalsaCadastroList().find((item) => {
      const campos = [item.codigo, item.romano, item.codigoInterno].map((x) =>
        normalizeSearchText(x)
      );
      return campos.some((campo) => campo && campo === compactSearch);
    }) || null
  );
}

function getBalsaCadastroFromRow(row = {}) {
  const tentativas = [
    row.codigo,
    row.barcaca,
    row.balsa,
    row.nomeBalsa,
    row.embarcacao,
    row.codigoInternoBalsa,
    row.codigoInterno,
    row.romano,
  ].filter(Boolean);

  for (const item of tentativas) {
    const encontrado = findBalsaCadastro(item);
    if (encontrado) return encontrado;
  }
  return null;
}

function getBalsaNomePrincipal(row = {}) {
  const cadastro = getBalsaCadastroFromRow(row);
  return String(
    cadastro?.codigo ||
      row.codigo ||
      row.barcaca ||
      row.nomeBalsa ||
      row.embarcacao ||
      row.balsa ||
      ''
  ).trim();
}

function getBalsaSubtitulo(row = {}) {
  const cadastro = getBalsaCadastroFromRow(row);
  const romano = row.romano || cadastro?.romano || '';
  const codigoInterno =
    row.codigoInternoBalsa ||
    row.codigoInterno ||
    cadastro?.codigoInterno ||
    '';
  const tipo = row.tipoBalsa || cadastro?.tipo || '';
  return [romano, codigoInterno, tipo].filter(Boolean).join(' · ');
}

function getBalsaTipo(row = {}) {
  const cadastro = getBalsaCadastroFromRow(row);
  return String(row.tipoBalsa || cadastro?.tipo || '')
    .trim()
    .toUpperCase();
}

function getBalsaTipoVisual(row = {}) {
  const tipo = getBalsaTipo(row);
  if (tipo.includes('RACKED')) {
    return {
      tipo: 'RACKED',
      label: 'RACKED',
      stripe: 'bg-cyan-300/75',
      chip: 'border-cyan-200 bg-cyan-50 text-cyan-700',
      pattern:
        'repeating-linear-gradient(180deg, rgba(103,232,249,0.95) 0 7px, rgba(103,232,249,0.18) 7px 12px)',
    };
  }
  if (tipo.includes('BOX')) {
    return {
      tipo: 'BOX',
      label: 'BOX',
      stripe: 'bg-slate-400/80',
      chip: 'border-slate-200 bg-slate-50 text-slate-700',
      pattern:
        'linear-gradient(180deg, rgba(148,163,184,0.95), rgba(71,85,105,0.65))',
    };
  }
  return {
    tipo,
    label: tipo || '',
    stripe: 'bg-white/30',
    chip: 'border-slate-200 bg-white/70 text-slate-600',
    pattern:
      'linear-gradient(180deg, rgba(255,255,255,0.40), rgba(255,255,255,0.12))',
  };
}

function getBalsaTipoShort(row = {}) {
  const tipo = getBalsaTipo(row);
  if (tipo.includes('RACKED')) return 'RCK';
  if (tipo.includes('BOX')) return 'BOX';
  if (!tipo) return '';
  return tipo.slice(0, 3);
}

function BalsaTypeFrontShape({ row, isEmpty = false, active = false }) {
  const tipo = getBalsaTipo(row);
  const label = getBalsaTipoShort(row);
  const isRacked = tipo.includes('RACKED');
  const isBox = tipo.includes('BOX');

  if (isEmpty) {
    return (
      <div className="mx-auto h-12 w-36 rounded-[18px] border-2 border-white/35 bg-white/10 shadow-inner" />
    );
  }

  return (
    <div
      className={`mx-auto flex h-14 w-40 items-center justify-center border-2 bg-white/80 text-[20px] font-black tracking-wide text-[#075f74] shadow-md ${
        isRacked
          ? 'rounded-[30px] border-white'
          : isBox
          ? 'rounded-lg border-white'
          : 'rounded-2xl border-white'
      } ${active ? 'bg-white/90 text-[#075f74]' : ''}`}
      title={tipo || 'Tipo da barcaça'}
    >
      {label || 'TIP'}
    </div>
  );
}

function getBalsaSuggestions(value, limit = 6) {
  const search = String(value || '')
    .trim()
    .toUpperCase();
  const compactSearch = normalizeSearchText(value);
  if (!search || compactSearch.length < 2) return [];
  return getBalsaCadastroList()
    .filter((item) => {
      const campos = [
        item.codigo,
        item.romano,
        item.codigoInterno,
        item.tipo,
        item.label,
      ].map((x) => String(x || '').toUpperCase());
      return campos.some((campo) => {
        const compactCampo = normalizeSearchText(campo);
        return campo.includes(search) || compactCampo.includes(compactSearch);
      });
    })
    .slice(0, limit);
}

function parseEmpurradorCadastroItem(item) {
  const text = String(item || '').trim();
  if (!text) return null;
  const parts = text
    .split('|')
    .map((p) => p.trim())
    .filter(Boolean);
  const numero = parts[0] || text;
  const romano = parts[1] || '';
  const codigo = parts[2] || '';
  const nome =
    numero === 'A DEFINIR'
      ? 'EMPURRADOR TBL A DEFINIR'
      : `EMPURRADOR TBL ${numero}`;
  const label =
    codigo && codigo !== 'A DEFINIR' ? `${numero} - ${codigo}` : numero;
  return { numero, romano, codigo, nome, label };
}

function getEmpurradorCadastroList() {
  return empurradoresCadastro.map(parseEmpurradorCadastroItem).filter(Boolean);
}

function findEmpurradorCadastro(value) {
  const search = String(value || '')
    .trim()
    .toUpperCase();
  const compactSearch = normalizeSearchText(value);
  if (!search) return null;
  return (
    getEmpurradorCadastroList().find((item) => {
      const campos = [
        item.numero,
        item.romano,
        item.codigo,
        item.nome,
        item.label,
      ].map((x) => String(x || '').toUpperCase());
      return campos.some((campo) => {
        const compactCampo = normalizeSearchText(campo);
        return (
          campo === search ||
          campo.includes(search) ||
          compactCampo === compactSearch ||
          compactCampo.includes(compactSearch)
        );
      });
    }) || null
  );
}

function getEmpurradorSuggestions(value, limit = 6) {
  const search = String(value || '')
    .trim()
    .toUpperCase();
  const compactSearch = normalizeSearchText(value);
  if (!search || compactSearch.length < 2) return [];
  return getEmpurradorCadastroList()
    .filter((item) => {
      const campos = [
        item.numero,
        item.romano,
        item.codigo,
        item.nome,
        item.label,
      ].map((x) => String(x || '').toUpperCase());
      return campos.some((campo) => {
        const compactCampo = normalizeSearchText(campo);
        return campo.includes(search) || compactCampo.includes(compactSearch);
      });
    })
    .slice(0, limit);
}

function romanToArabic(roman) {
  if (!roman) return '';
  const clean = String(roman)
    .toUpperCase()
    .replace(/[^IVXLCDM]/g, '');
  if (!clean) return String(roman).replace(/[^0-9]/g, '') || '';
  const map = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let total = 0;
  for (let i = 0; i < clean.length; i++) {
    const current = map[clean[i]] || 0;
    const next = map[clean[i + 1]] || 0;
    total += current < next ? -current : current;
  }
  return total;
}

function normalizeRows(rows) {
  return rows.map((r, index) => {
    const normalized = {
      comboio: r.comboio || '72',
      empurrador: r.empurrador || '128 - 7049',
      vistoria: r.vistoria || '45-001036',
      saidaMir: r.saidaMir || '2025-11-10T05:55',
      statusComboio:
        r.statusComboio || (r.comboio === '71' ? 'FECHADO' : 'ATUAL'),
      formacaoComboio: r.formacaoComboio || '',
      statusBalsa:
        r.statusBalsa ||
        (Number(r.peso || 0) > 0 ? 'FATURADA' : 'EM CARREGAMENTO'),
      faturamentoMisto: r.faturamentoMisto || false,
      pesoTotalBalsa: r.pesoTotalBalsa || '',
      ...r,
      id: r.id || `L${Date.now()}${index}`,
    };
    return {
      ...normalized,
      grupoBalsaId: normalized.grupoBalsaId || getPhysicalBalsaKey(normalized),
    };
  });
}

function getPhysicalBalsaKey(row) {
  const comboio = String(row.comboio || 'SEM_COMBOIO').trim();
  const seq = String(row.seq || 'SEM_SEQ').trim();
  const balsa = normalizeSearchText(
    row.codigo ||
      row.codigoInternoBalsa ||
      row.romano ||
      row.balsa ||
      'SEM_BALSA'
  );
  return `${comboio}|${seq}|${balsa}`;
}

function getPhysicalBalsaGroups(rows) {
  const grouped = new Map();
  normalizeRows(rows || []).forEach((row) => {
    const key = row.grupoBalsaId || getPhysicalBalsaKey(row);
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key).push(row);
  });
  return grouped;
}

function countPhysicalBalsas(rows) {
  return getPhysicalBalsaGroups(rows).size;
}

function isMixedGroup(groupRows) {
  if (!groupRows || groupRows.length <= 1)
    return Boolean(groupRows?.[0]?.faturamentoMisto);
  const clientesGrupo = new Set(
    groupRows.map((row) => row.cliente).filter(Boolean)
  );
  return (
    groupRows.some((row) => row.faturamentoMisto) || clientesGrupo.size > 1
  );
}

function buildPhysicalDisplayRow(groupRows) {
  const list = normalizeRows(groupRows || []);
  const first = list[0] || {};
  const pesoPartes = list.reduce((acc, row) => acc + Number(row.peso || 0), 0);
  const pesoTotal = Number(first.pesoTotalBalsa || 0) || pesoPartes;
  const clientesGrupo = Array.from(
    new Set(list.map((row) => row.cliente).filter(Boolean))
  );
  const statusPrioridade = [
    'PENDENTE',
    'EM CARREGAMENTO',
    'CARREGADA',
    'AGUARDANDO FATURAMENTO',
    'NOMEADA',
    'FATURADA',
  ];
  const status =
    statusPrioridade.find((s) => list.some((row) => row.statusBalsa === s)) ||
    first.statusBalsa ||
    'EM CARREGAMENTO';
  return {
    ...first,
    id: first.grupoBalsaId || first.id,
    grupoBalsaId: first.grupoBalsaId || getPhysicalBalsaKey(first),
    peso: pesoTotal,
    pesoPartes,
    cliente: clientesGrupo.length > 1 ? 'MISTO' : first.cliente || '',
    clientesMistos: clientesGrupo,
    faturamentoMisto: isMixedGroup(list),
    partesFaturamento: list,
    statusBalsa: status,
  };
}

function exportJson(rows) {
  const blob = new Blob([JSON.stringify(rows, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'bd-faturamento.json';
  a.click();
  URL.revokeObjectURL(url);
}

function printDocument(title = 'Impressão') {
  const printSource =
    document.querySelector("[data-print-area='true']") ||
    document.querySelector('main') ||
    document.body;
  const styles = Array.from(
    document.querySelectorAll('style, link[rel="stylesheet"]')
  )
    .map((node) => node.outerHTML)
    .join(String.fromCharCode(10));

  const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  ${styles}
  <style>
    @page { size: A4 portrait; margin: 8mm; }
    * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; color: #0f172a !important; font-family: Arial, sans-serif !important; }

    aside, header, nav, button, select, input, textarea, .print\:hidden { display: none !important; }
    main { margin: 0 !important; padding: 0 !important; width: 100% !important; min-height: auto !important; }
    main > div, main > div > div, main > div > div > div { padding: 0 !important; margin: 0 !important; }

    .ml-72, .lg\:ml-72 { margin-left: 0 !important; }
    .p-4, .p-5, .p-6, .p-8, .p-10 { padding: 6mm !important; }
    .mt-4 { margin-top: 4mm !important; }
    .mt-5 { margin-top: 5mm !important; }
    .mt-6 { margin-top: 6mm !important; }
    .mt-8 { margin-top: 7mm !important; }
    .space-y-6 > * + * { margin-top: 6mm !important; }
    .space-y-8 > * + * { margin-top: 0 !important; }

    .shadow-sm, .shadow-md, .shadow-lg, .shadow-xl, .shadow-2xl { box-shadow: none !important; }
    .rounded-3xl, .rounded-2xl { border-radius: 0 !important; }
    .border { border-color: #111827 !important; }
    .bg-slate-100, .bg-slate-50 { background: #f8fafc !important; }
    .bg-white { background: #fff !important; }
    .overflow-auto, .overflow-x-auto, .overflow-hidden { overflow: visible !important; }
    .max-w-6xl, .max-w-5xl, .print\:max-w-none { max-width: none !important; }
    .mx-auto { margin-left: auto !important; margin-right: auto !important; }

    table { width: 100% !important; border-collapse: collapse !important; page-break-inside: auto; }
    tr { page-break-inside: avoid; page-break-after: auto; }
    th, td { border-color: #111827 !important; }

    .print\:break-after-page, [data-a4-page='true'] { break-after: page; page-break-after: always; }
    [data-a4-page='true'] {
      width: 194mm !important;
      min-height: 281mm !important;
      margin: 0 auto !important;
      background: #fff !important;
      page-break-inside: avoid;
    }
    [data-a4-page='true']:last-child { break-after: auto; page-break-after: auto; }
  </style>
</head>
<body>
  ${printSource.innerHTML}
</body>
</html>`;

  const oldFrame = document.getElementById('tbl-print-frame');
  if (oldFrame) oldFrame.remove();

  const iframe = document.createElement('iframe');
  iframe.id = 'tbl-print-frame';
  iframe.title = title;
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.style.opacity = '0';
  document.body.appendChild(iframe);

  const frameWindow = iframe.contentWindow;
  const frameDoc = iframe.contentDocument || frameWindow?.document;

  if (!frameWindow || !frameDoc) {
    alert(
      'Não foi possível preparar a impressão. Tente novamente ou use Ctrl+P na tela do documento.'
    );
    iframe.remove();
    return;
  }

  frameDoc.open();
  frameDoc.write(html);
  frameDoc.close();

  let didPrint = false;

  const cleanup = () => {
    setTimeout(() => {
      const el = document.getElementById('tbl-print-frame');
      if (el) el.remove();
    }, 1200);
  };

  const runPrint = () => {
    if (didPrint) return;
    didPrint = true;
    try {
      frameWindow.focus();
      frameWindow.print();
      cleanup();
    } catch (error) {
      console.error('Erro ao imprimir:', error);
      alert(
        'O navegador não permitiu abrir a impressão automaticamente. Abra a tela do documento e use Ctrl+P.'
      );
      cleanup();
    }
  };

  iframe.onload = runPrint;
  setTimeout(runPrint, 600);
}

function getComboioAutoStatus(comboioRows, formacaoInput) {
  const rows = normalizeRows(comboioRows || []);
  const balsasFisicas = countPhysicalBalsas(rows);
  const formacao = Number(
    formacaoInput ||
      rows[0]?.formacaoComboio ||
      inferFormacao(balsasFisicas || 25)
  );
  if (!rows.length) return 'AGUARDANDO FORMAÇÃO';

  const hasDocumentIssue = rows.some(
    (row) =>
      row.statusBalsa === 'FATURADA' && getDocumentPendencia(row).length > 0
  );
  if (hasDocumentIssue) return 'COM PENDÊNCIA';

  const allFaturadas =
    balsasFisicas >= formacao &&
    rows.every((row) => row.statusBalsa === 'FATURADA');
  if (allFaturadas) return 'PRONTO PARA FECHAMENTO';

  if (
    rows.some(
      (row) =>
        row.statusBalsa === 'AGUARDANDO FATURAMENTO' ||
        row.statusBalsa === 'CARREGADA'
    )
  )
    return 'AGUARDANDO FATURAMENTO';
  if (rows.some((row) => row.statusBalsa === 'EM CARREGAMENTO'))
    return 'EM CARREGAMENTO';
  if (rows.some((row) => row.statusBalsa === 'NOMEADA')) return 'EM NOMEAÇÃO';
  return 'EM ANDAMENTO';
}

function getComboios(rows) {
  const normalized = normalizeRows(rows);
  const grouped = new Map();
  normalized.forEach((row) => {
    const id = row.comboio || 'SEM COMBOIO';
    if (!grouped.has(id)) {
      grouped.set(id, {
        id,
        comboio: id,
        empurrador: row.empurrador || '',
        vistoria: row.vistoria || '',
        saidaMir: row.saidaMir || '',
        status: row.statusComboio || 'EM ANDAMENTO',
        formacao: row.formacaoComboio || '',
        balsas: 0,
        peso: 0,
        nfe: 0,
        clientes: new Set(),
        terminais: new Set(),
        ultimaData: row.data || '',
        rows: [],
      });
    }
    const item = grouped.get(id);
    item.rows.push(row);
    item.balsas += 1;
    item.peso += Number(row.peso || 0);
    item.nfe += Number(row.qtdNfe || 0);
    if (row.cliente) item.clientes.add(row.cliente);
    if (row.terminal) item.terminais.add(row.terminal);
    if (!item.formacao && row.formacaoComboio)
      item.formacao = row.formacaoComboio;
    if (row.data && row.data > item.ultimaData) item.ultimaData = row.data;
  });
  return Array.from(grouped.values())
    .map((item) => {
      const balsasFisicas = countPhysicalBalsas(item.rows);
      const formacao = item.formacao || inferFormacao(balsasFisicas);
      const autoStatus = getComboioAutoStatus(item.rows, formacao);
      return {
        ...item,
        balsas: balsasFisicas,
        lancamentos: item.rows.length,
        clientes: Array.from(item.clientes),
        terminais: Array.from(item.terminais),
        formacao,
        autoStatus,
        status: item.rows.every((row) => row.statusComboio === 'FECHADO')
          ? 'FECHADO'
          : autoStatus,
      };
    })
    .sort((a, b) => Number(b.comboio) - Number(a.comboio));
}

const menu = [
  { type: 'section', label: 'Operação' },
  { key: 'inicio', label: 'INÍCIO', icon: Home },
  { key: 'mapa', label: 'Mapa do Comboio', icon: Ship },
  { key: 'form', label: 'Form. Faturamento', icon: ClipboardList },
  { key: 'pendencias', label: 'Pendências', icon: ShieldCheck },

  { type: 'section', label: 'Consultas' },
  { key: 'painel', label: 'Painel', icon: BarChart3 },
  { key: 'comboio', label: 'Consulta de Comboio', icon: Ship },
  { key: 'bd', label: 'BD / Edição', icon: Database },
  { key: 'conferencia', label: 'Conferência BD', icon: ShieldCheck },
  { key: 'auditoria', label: 'Auditoria', icon: Clock },
  { key: 'saldo', label: 'Faturamento x Saldo', icon: PackageCheck },

  { type: 'section', label: 'Documentos' },
  { key: 'malote', label: 'Malote', icon: FileText },
  { key: 'lacres', label: 'Lacres', icon: ShieldCheck },
  { key: 'termo', label: 'Termo Responsabilidade', icon: ShieldCheck },
  { key: 'capas', label: 'Capas', icon: FileText },
  { key: 'pacote', label: 'Pacote do Comboio', icon: PackageCheck },

  { type: 'section', label: 'Administração' },
  { key: 'usuarios', label: 'Usuários / Utilitários', icon: Users },
];

function toDbFaturamento(row) {
  const id = String(row.id || `L${Date.now()}`);
  return {
    id,
    comboio: String(row.comboio || ''),
    seq: row.seq ? Number(row.seq) : null,
    balsa: row.romano || row.codigo || row.balsa || '',
    cliente: row.cliente || '',
    status_balsa: row.statusBalsa || '',
    payload: { ...row, id },
    atualizado_em: new Date().toISOString(),
  };
}

function fromDbFaturamento(record) {
  const payload = record.payload || {};
  return {
    ...payload,
    id: record.id || payload.id,
    comboio: payload.comboio || record.comboio || '',
    seq: payload.seq ?? record.seq,
    cliente: payload.cliente || record.cliente || '',
    statusBalsa: payload.statusBalsa || record.status_balsa || '',
  };
}

function toDbAuditoria(entry) {
  return {
    id: entry.id,
    data_hora: entry.dataHora || new Date().toISOString(),
    usuario: entry.usuario || 'Usuário',
    acao: entry.acao || 'REGISTRO',
    comboio: entry.comboio || '',
    balsa: entry.balsa || '',
    seq: String(entry.seq || ''),
    payload: entry,
  };
}

function AppShell() {
  const [active, setActive] = useState('inicio');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const defaultComboio = useMemo(() => {
    const max = Math.max(
      ...normalizeRows(initialRows).map((r) => Number(r.comboio) || 0)
    );
    return String(Number.isFinite(max) && max > 0 ? max : 72);
  }, []);
  const [rows, setRows] = useState(() => {
    try {
      const saved = localStorage.getItem('tbl_faturamento_rows');
      return normalizeRows(saved ? JSON.parse(saved) : initialRows);
    } catch {
      return normalizeRows(initialRows);
    }
  });
  const [search, setSearch] = useState('');
  const [currentComboio, setCurrentComboio] = useState(
    () => localStorage.getItem('tbl_current_comboio') || defaultComboio
  );
  const [editingRow, setEditingRow] = useState(null);
  const [user, setUser] = useState({
    matricula: '505.20',
    nome: 'João Pedro da Silva Prado',
    primeiroNome: 'João',
  });
  const [usuarios, setUsuarios] = useState(() => {
    try {
      const saved = localStorage.getItem('tbl_usuarios');
      return saved
        ? JSON.parse(saved)
        : [
            {
              matricula: '505.20',
              nome: 'João Pedro da Silva Prado',
              email: 'joao.prado@tbl.com.br',
              ativo: true,
            },
            {
              matricula: '596.20',
              nome: 'Huklei Brendon Nunes Caye',
              email: 'huklei.brendon@tbl.com.br',
              ativo: true,
            },
            {
              matricula: '399.20',
              nome: 'Luiz dos Santos Ribeiro Júnior',
              email: 'luiz.ribeiro@tbl.com.br',
              ativo: true,
            },
            {
              matricula: '72.20',
              nome: 'Toni Roberto Silveira Cardoso',
              email: 'toni@tbl.com.br',
              ativo: true,
            },
            {
              matricula: '559.20',
              nome: 'Mikael Lucas da Silva Palheta',
              email: 'mikael.palheta@tbl.com.br',
              ativo: true,
            },
          ];
    } catch {
      return [];
    }
  });
  const [auditLog, setAuditLog] = useState(() => {
    try {
      const saved = localStorage.getItem('tbl_auditoria');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [dbStatus, setDbStatus] = useState(
    LOCAL_PREVIEW_MODE
      ? 'Prévia usando banco local'
      : 'Conectando ao banco online...'
  );

  useEffect(() => {
    localStorage.setItem('tbl_faturamento_rows', JSON.stringify(rows));
  }, [rows]);

  useEffect(() => {
    localStorage.setItem('tbl_current_comboio', currentComboio);
  }, [currentComboio]);

  useEffect(() => {
    localStorage.setItem('tbl_usuarios', JSON.stringify(usuarios));
  }, [usuarios]);

  useEffect(() => {
    localStorage.setItem('tbl_auditoria', JSON.stringify(auditLog));
  }, [auditLog]);

  useEffect(() => {
    let cancelled = false;
    async function carregarBancoOnline() {
      if (LOCAL_PREVIEW_MODE) {
        setDbStatus('Prévia usando banco local/localStorage');
        return;
      }
      try {
        setDbStatus('Carregando banco online...');
        const { data, error } = await supabase
          .from('faturamentos')
          .select('*')
          .order('comboio', { ascending: false })
          .order('seq', { ascending: true });
        if (error) throw error;
        if (cancelled) return;
        if (data && data.length) {
          setRows(normalizeRows(data.map(fromDbFaturamento)));
          setDbStatus(`Banco online conectado · ${data.length} registro(s)`);
        } else {
          setDbStatus('Banco online conectado · sem registros ainda');
        }
      } catch (error) {
        console.error('Erro ao carregar Supabase:', error);
        if (!cancelled)
          setDbStatus(`Banco online indisponível: ${error?.message || error}`);
      }
    }
    carregarBancoOnline();
    return () => {
      cancelled = true;
    };
  }, []);

  function addAudit(action, details = {}) {
    const entry = {
      id: `AUD${Date.now()}${Math.random().toString(16).slice(2)}`,
      dataHora: new Date().toISOString(),
      usuario: user.primeiroNome || user.nome || 'Usuário',
      acao: action,
      ...details,
    };
    setAuditLog((old) => [entry, ...old].slice(0, 1000));
    supabase
      .from('auditoria')
      .insert(toDbAuditoria(entry))
      .then(({ error }) => {
        if (error)
          console.warn('Falha ao salvar auditoria online:', error.message);
      });
  }

  const normalizedRows = useMemo(() => normalizeRows(rows), [rows]);
  const comboios = useMemo(() => getComboios(normalizedRows), [normalizedRows]);
  const activeRows = useMemo(
    () =>
      normalizedRows.filter(
        (row) => String(row.comboio) === String(currentComboio)
      ),
    [normalizedRows, currentComboio]
  );

  const metrics = useMemo(() => buildMetrics(activeRows), [activeRows]);
  const geralMetrics = useMemo(
    () => buildMetrics(normalizedRows),
    [normalizedRows]
  );

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return normalizedRows.filter((row) =>
      Object.values(row).join(' ').toLowerCase().includes(q)
    );
  }, [normalizedRows, search]);

  async function addRow(row) {
    const incomingRows = Array.isArray(row) ? row : [row];
    const keepFormAfterSave = incomingRows.some((item) =>
      Boolean(item?._keepFormAfterSave)
    );
    const payloads = incomingRows.map((item, index) => {
      const payload = {
        ...item,
        id: item.id || `L${Date.now()}${index}`,
        status: 'SALVO',
      };
      delete payload._keepFormAfterSave;
      return payload;
    });

    const dbPayload = Array.isArray(row)
      ? payloads.map(toDbFaturamento)
      : toDbFaturamento(payloads[0]);
    const { error } = await supabase.from('faturamentos').upsert(dbPayload);
    if (error) {
      alert(`Erro ao salvar no banco online: ${error.message}`);
      setDbStatus(`Erro ao salvar: ${error.message}`);
      return false;
    }

    setRows((old) => {
      const ids = new Set(payloads.map((payload) => String(payload.id || '')));
      const remaining = old.filter(
        (oldRow) => !ids.has(String(oldRow.id || ''))
      );
      return normalizeRows([...payloads, ...remaining]);
    });

    payloads.forEach((payload) => {
      addAudit('CRIADO', {
        comboio: payload.comboio,
        balsa: payload.romano || payload.codigo,
        seq: payload.seq,
        novo: payload,
      });
    });

    setDbStatus(
      `Banco online atualizado · ${payloads.length} lançamento(s) salvo(s)`
    );
    setCurrentComboio(payloads[0]?.comboio || currentComboio);
    if (!keepFormAfterSave) {
      setEditingRow(null);
      setActive('bd');
    }
    return true;
  }

  async function updateRow(updated) {
    const keepFormAfterSave = Boolean(updated?._keepFormAfterSave);
    const cleanUpdated = { ...updated };
    delete cleanUpdated._keepFormAfterSave;
    const oldRow = normalizedRows.find((row) => row.id === cleanUpdated.id);
    const changedFields = oldRow
      ? Object.keys(cleanUpdated).filter(
          (key) =>
            JSON.stringify(oldRow[key] ?? '') !==
            JSON.stringify(cleanUpdated[key] ?? '')
        )
      : [];
    const payload = { ...cleanUpdated, status: 'ALTERADO' };
    const { error } = await supabase
      .from('faturamentos')
      .upsert(toDbFaturamento(payload));
    if (error) {
      alert(`Erro ao atualizar no banco online: ${error.message}`);
      setDbStatus(`Erro ao atualizar: ${error.message}`);
      return;
    }
    setRows((old) =>
      normalizeRows(old.map((row) => (row.id === updated.id ? payload : row)))
    );
    addAudit('ALTERADO', {
      comboio: cleanUpdated.comboio,
      balsa: cleanUpdated.romano || cleanUpdated.codigo,
      seq: cleanUpdated.seq,
      campos: changedFields,
      anterior: oldRow,
      novo: cleanUpdated,
    });
    setDbStatus('Banco online atualizado · lançamento alterado');
    setCurrentComboio(cleanUpdated.comboio || currentComboio);
    if (!keepFormAfterSave) {
      setEditingRow(null);
      setActive('bd');
    }
  }

  async function deleteRow(rowToDelete) {
    const target =
      typeof rowToDelete === 'object' ? rowToDelete : { id: rowToDelete };
    const found = normalizedRows.find((row) => {
      const sameId =
        target.id && String(row.id || '') === String(target.id || '');
      const sameComboio =
        String(row.comboio || '') === String(target.comboio || '');
      const sameSeq = String(row.seq || '') === String(target.seq || '');
      const rowBalsa = String(row.romano || row.codigo || row.balsa || '')
        .trim()
        .toUpperCase();
      const targetBalsa = String(
        target.romano || target.codigo || target.balsa || ''
      )
        .trim()
        .toUpperCase();
      const sameBalsa = rowBalsa && targetBalsa && rowBalsa === targetBalsa;
      const sameCarregamento =
        String(row.controle || '') &&
        String(row.controle || '') === String(target.controle || '');
      return (
        sameId || (sameComboio && sameSeq && (sameBalsa || sameCarregamento))
      );
    });

    if (!found) {
      alert(
        'Não foi possível localizar esse lançamento no banco para excluir.'
      );
      return;
    }

    const { error } = await supabase
      .from('faturamentos')
      .delete()
      .eq('id', found.id);
    if (error) {
      alert(`Erro ao excluir no banco online: ${error.message}`);
      setDbStatus(`Erro ao excluir: ${error.message}`);
      return;
    }

    setRows((old) =>
      normalizeRows(
        old.filter((row) => String(row.id || '') !== String(found.id || ''))
      )
    );
    addAudit('EXCLUÍDO', {
      comboio: found.comboio,
      balsa: found.romano || found.codigo,
      seq: found.seq,
      anterior: found,
    });
    setDbStatus('Banco online atualizado · lançamento excluído');
  }

  function editRow(row) {
    setEditingRow(row);
    setActive('form');
  }

  function startNewAtPosition(comboio, position, defaults = {}) {
    const comboioRows = normalizedRows.filter(
      (row) => String(row.comboio) === String(comboio)
    );
    const base = blankForm(user, comboio, comboioRows);
    const formacao =
      comboioRows[0]?.formacaoComboio ||
      base.formacaoComboio ||
      inferFormacao(comboioRows.length || 25);
    const seq = getSeqFromPosition(position.linha, position.fileira, formacao);
    setCurrentComboio(comboio);
    setEditingRow({
      ...base,
      comboio,
      formacaoComboio: formacao,
      seq,
      linhaComboio: position.linha,
      fileiraComboio: position.fileira,
      posicaoNautica: getPosicaoNautica(
        position.linha,
        position.fileira,
        formacao
      ),
      statusBalsa: defaults.statusBalsa || 'EM CARREGAMENTO',
      cliente: defaults.cliente || base.cliente || 'ADM',
      produto: defaults.produto || base.produto || 'MILHO',
    });
    setActive('form');
  }

  function startMixedPart(sourceRow) {
    const source = sourceRow?.partesFaturamento?.[0] || sourceRow || {};
    const comboio = source.comboio || currentComboio;
    const base = blankForm(
      user,
      comboio,
      normalizedRows.filter((row) => String(row.comboio) === String(comboio))
    );
    setCurrentComboio(comboio);
    setEditingRow({
      ...base,
      comboio,
      empurrador: source.empurrador || base.empurrador,
      vistoria: source.vistoria || base.vistoria,
      saidaMir: source.saidaMir || base.saidaMir,
      formacaoComboio: source.formacaoComboio || base.formacaoComboio,
      seq: source.seq || base.seq,
      linhaComboio: source.linhaComboio || base.linhaComboio,
      fileiraComboio: source.fileiraComboio || base.fileiraComboio,
      posicaoNautica: source.posicaoNautica || base.posicaoNautica,
      romano: source.romano || '',
      codigo: source.codigo || '',
      codigoInternoBalsa: source.codigoInternoBalsa || '',
      tipoBalsa: source.tipoBalsa || '',
      produto: source.produto || base.produto,
      terminal: source.terminal || base.terminal,
      destino: source.destino || base.destino,
      controle: source.controle || '',
      osHidroviaria: source.osHidroviaria || '',
      origem: source.origem || '',
      lacres: source.lacres || '',
      cliente: 'A DEFINIR',
      peso: '',
      nfs: '',
      mdf: '',
      qtdNfe: '',
      statusBalsa: 'EM CARREGAMENTO',
      faturamentoMisto: true,
      pesoTotalBalsa:
        sourceRow?.pesoTotalBalsa ||
        sourceRow?.peso ||
        sourceRow?.pesoPartes ||
        source.pesoTotalBalsa ||
        source.peso ||
        '',
      grupoBalsaId:
        sourceRow?.grupoBalsaId ||
        source.grupoBalsaId ||
        getPhysicalBalsaKey(source),
    });
    setActive('form');
  }

  async function updateBalsaStatus(rowToUpdate, statusBalsa, updates = {}) {
    const oldRow = normalizedRows.find(
      (row) => String(row.id || '') === String(rowToUpdate.id || '')
    );
    if (!oldRow) return;
    const novo = {
      ...oldRow,
      statusBalsa,
      ...updates,
      status: statusBalsa === 'FATURADA' ? 'ALTERADO' : oldRow.status,
      atualizadoEm: new Date().toISOString(),
      atualizadoPor: user.primeiroNome || user.nome,
    };
    const { error } = await supabase
      .from('faturamentos')
      .upsert(toDbFaturamento(novo));
    if (error) {
      alert(`Erro ao atualizar status no banco online: ${error.message}`);
      setDbStatus(`Erro ao atualizar status: ${error.message}`);
      return;
    }
    setRows((old) =>
      normalizeRows(
        old.map((row) =>
          String(row.id || '') === String(rowToUpdate.id || '') ? novo : row
        )
      )
    );
    addAudit('STATUS ALTERADO', {
      comboio: novo.comboio,
      balsa: novo.romano || novo.codigo,
      seq: novo.seq,
      campo: 'statusBalsa',
      anterior: oldRow.statusBalsa,
      novo: statusBalsa,
    });
    setDbStatus('Banco online atualizado · status alterado');
  }

  async function finalizarComboio() {
    const comboioRows = normalizedRows.filter(
      (row) => String(row.comboio) === String(currentComboio)
    );
    const balsasFisicas = countPhysicalBalsas(comboioRows);
    const formacao = Number(
      comboioRows[0]?.formacaoComboio || inferFormacao(balsasFisicas || 25)
    );
    const issues = [];
    if (balsasFisicas < formacao)
      issues.push(`faltam ${formacao - balsasFisicas} posição(ões)`);
    comboioRows.forEach((row) => {
      const pend = getDocumentPendencia(row);
      if (pend.length)
        issues.push(
          `Seq. ${row.seq} / ${row.romano || row.codigo}: ${pend.join(', ')}`
        );
    });
    if (issues.length) {
      alert(
        `Não é possível finalizar o comboio ${currentComboio}.${String.fromCharCode(
          10
        )}${String.fromCharCode(10)}${issues
          .slice(0, 12)
          .join(String.fromCharCode(10))}${
          issues.length > 12 ? String.fromCharCode(10) + '...' : ''
        }`
      );
      return;
    }

    const atualizados = comboioRows.map((row) => ({
      ...row,
      statusComboio: 'FECHADO',
      atualizadoEm: new Date().toISOString(),
      atualizadoPor: user.primeiroNome || user.nome,
    }));
    const { error } = await supabase
      .from('faturamentos')
      .upsert(atualizados.map(toDbFaturamento));
    if (error) {
      alert(`Erro ao finalizar no banco online: ${error.message}`);
      setDbStatus(`Erro ao finalizar: ${error.message}`);
      return;
    }
    setRows((old) =>
      normalizeRows(
        old.map((row) =>
          String(row.comboio) === String(currentComboio)
            ? {
                ...row,
                statusComboio: 'FECHADO',
                atualizadoEm: new Date().toISOString(),
                atualizadoPor: user.primeiroNome || user.nome,
              }
            : row
        )
      )
    );
    addAudit('COMBOIO FINALIZADO', {
      comboio: currentComboio,
      balsa: 'TODAS',
      seq: '-',
      novo: {
        statusComboio: 'FECHADO',
        totalBalsas: balsasFisicas,
        lancamentos: comboioRows.length,
      },
    });
    setDbStatus('Banco online atualizado · comboio finalizado');
    alert(`Comboio ${currentComboio} finalizado com sucesso.`);
  }

  function openComboio(comboio) {
    setCurrentComboio(comboio);
    setActive('comboio');
  }

  function importJsonFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '[]'));
        const importedRows = Array.isArray(parsed) ? parsed : parsed.rows;
        if (!Array.isArray(importedRows)) throw new Error('Formato inválido');
        const normalized = normalizeRows(importedRows);
        setRows(normalized);
        const maxComboio = Math.max(
          ...normalized.map((r) => Number(r.comboio) || 0)
        );
        if (Number.isFinite(maxComboio) && maxComboio > 0)
          setCurrentComboio(String(maxComboio));
        setEditingRow(null);
        setActive('conferencia');
      } catch (error) {
        alert(
          'Não foi possível importar o banco. Use o JSON extraído da aba BD da planilha.'
        );
      } finally {
        event.target.value = '';
      }
    };
    reader.readAsText(file);
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <aside
        className={`fixed left-0 top-0 z-40 h-screen w-72 bg-[#073B4C] text-white shadow-2xl transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 border-b border-white/10">
          <div className="text-xs uppercase tracking-[0.25em] text-cyan-200">
            Transportes Bertolini
          </div>
          <div className="mt-2 text-2xl font-bold leading-tight">
            Gestão Unificada
          </div>
          <div className="mt-1 text-sm text-cyan-100">
            Faturamento Web {APP_VERSION}
          </div>
        </div>
        <nav className="p-3 space-y-1">
          {menu.map((item, index) => {
            if (item.type === 'section') {
              return (
                <div
                  key={`section-${item.label}-${index}`}
                  className="px-4 pt-4 pb-1 text-[10px] font-black uppercase tracking-[0.22em] text-cyan-200/80"
                >
                  {item.label}
                </div>
              );
            }
            const Icon = item.icon;
            const selected = active === item.key;
            return (
              <button
                key={item.key}
                onClick={() => {
                  setActive(item.key);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 rounded-2xl px-4 py-2.5 text-left transition ${
                  selected
                    ? 'bg-white text-[#073B4C] shadow-lg'
                    : 'hover:bg-white/10 text-cyan-50'
                }`}
              >
                <Icon size={18} />
                <span className="text-sm font-semibold">{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10 text-xs text-cyan-100">
          <div className="flex items-center gap-2">
            <Lock size={14} /> Acesso por matrícula
          </div>
          <div className="mt-2 opacity-80">
            Agora com edição de lançamentos e consulta de comboios
            atuais/antigos.
          </div>
        </div>
      </aside>

      <main className="min-h-screen lg:ml-72">
        <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200 px-4 lg:px-8 py-4 flex items-center justify-between gap-4">
          <button
            onClick={() => setSidebarOpen((old) => !old)}
            className="lg:hidden rounded-xl border px-3 py-2 text-sm font-bold hover:bg-slate-50"
          >
            ☰
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {menu.find((m) => m.key === active)?.label}
            </h1>
            <p className="text-sm text-slate-500">
              Bem-vindo(a), {user.primeiroNome} · Comboio atual:{' '}
              <b>{currentComboio}</b> · {new Date().toLocaleDateString('pt-BR')}
            </p>
            <p
              className={`mt-1 text-xs font-bold ${
                dbStatus.includes('Erro') || dbStatus.includes('indisponível')
                  ? 'text-red-600'
                  : 'text-emerald-700'
              }`}
            >
              ● {dbStatus}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={currentComboio}
              onChange={(e) => setCurrentComboio(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold outline-none focus:border-[#007BAF] focus:ring-4 focus:ring-cyan-100"
            >
              {comboios.map((c) => (
                <option key={c.comboio} value={c.comboio}>
                  Comboio {c.comboio} · {c.status}
                </option>
              ))}
            </select>
            <label className="rounded-xl border px-4 py-2 text-sm font-semibold hover:bg-slate-50 flex gap-2 items-center cursor-pointer">
              <Database size={16} />
              Importar BD
              <input
                type="file"
                accept=".json,application/json"
                className="hidden"
                onChange={importJsonFile}
              />
            </label>
            <button
              onClick={finalizarComboio}
              className="rounded-xl border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 flex gap-2 items-center"
            >
              <ShieldCheck size={16} />
              Finalizar comboio
            </button>
            <button
              onClick={() => setRows(normalizeRows(initialRows))}
              className="rounded-xl border px-4 py-2 text-sm font-semibold hover:bg-slate-50 flex gap-2 items-center"
            >
              <RefreshCw size={16} />
              Restaurar base demo
            </button>
            <button
              onClick={() => exportJson(normalizedRows)}
              className="rounded-xl bg-[#007BAF] px-4 py-2 text-sm font-semibold text-white hover:opacity-90 flex gap-2 items-center"
            >
              <Download size={16} />
              Exportar BD
            </button>
          </div>
        </header>

        <div className="p-4 lg:p-8">
          <div key={active}>
            {active === 'inicio' && (
              <Inicio
                metrics={metrics}
                geralMetrics={geralMetrics}
                user={user}
                setUser={setUser}
                setActive={setActive}
                currentComboio={currentComboio}
                comboios={comboios}
                openComboio={openComboio}
              />
            )}
            {active === 'mapa' && (
              <MapaComboio
                rows={activeRows}
                currentComboio={currentComboio}
                comboios={comboios}
                setCurrentComboio={setCurrentComboio}
                onEdit={editRow}
                onDelete={deleteRow}
                onStartPosition={startNewAtPosition}
                onStartMixedPart={startMixedPart}
                onStatusChange={updateBalsaStatus}
              />
            )}
            {active === 'form' && (
              <FormFaturamento
                onSave={addRow}
                onUpdate={updateRow}
                rows={activeRows}
                metrics={metrics}
                user={user}
                currentComboio={currentComboio}
                editingRow={editingRow}
                clearEditing={() => setEditingRow(null)}
              />
            )}
            {active === 'painel' && (
              <Painel
                rows={activeRows}
                metrics={metrics}
                currentComboio={currentComboio}
              />
            )}
            {active === 'saldo' && (
              <Saldo rows={activeRows} currentComboio={currentComboio} />
            )}
            {active === 'bd' && (
              <BancoDados
                rows={filtered}
                search={search}
                setSearch={setSearch}
                onEdit={editRow}
                onDelete={deleteRow}
                comboios={comboios}
                currentComboio={currentComboio}
                setCurrentComboio={setCurrentComboio}
              />
            )}
            {active === 'pendencias' && (
              <Pendencias
                rows={activeRows}
                currentComboio={currentComboio}
                onEdit={editRow}
                onStatusChange={updateBalsaStatus}
              />
            )}
            {active === 'comboio' && (
              <ConsultaComboio
                rows={normalizedRows}
                comboios={comboios}
                currentComboio={currentComboio}
                setCurrentComboio={setCurrentComboio}
                setActive={setActive}
                onEdit={editRow}
                onDelete={deleteRow}
              />
            )}
            {active === 'conferencia' && (
              <ConferenciaBD rows={normalizedRows} comboios={comboios} />
            )}
            {active === 'auditoria' && (
              <Auditoria auditLog={auditLog} setAuditLog={setAuditLog} />
            )}
            {active === 'malote' && (
              <Malote
                rows={activeRows}
                metrics={metrics}
                currentComboio={currentComboio}
              />
            )}
            {active === 'lacres' && (
              <Lacres rows={activeRows} currentComboio={currentComboio} />
            )}
            {active === 'termo' && (
              <TermoResponsabilidade
                rows={activeRows}
                metrics={metrics}
                currentComboio={currentComboio}
              />
            )}
            {active === 'capas' && (
              <Capas
                rows={activeRows}
                metrics={metrics}
                currentComboio={currentComboio}
              />
            )}
            {active === 'pacote' && (
              <PacoteComboio
                rows={activeRows}
                metrics={metrics}
                currentComboio={currentComboio}
              />
            )}
            {active === 'usuarios' && (
              <Usuarios
                user={user}
                setUser={setUser}
                usuarios={usuarios}
                setUsuarios={setUsuarios}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function getClienteBase(cliente) {
  const c = String(cliente || '').toUpperCase();
  if (c.includes('ADM')) return 'ADM';
  if (c.includes('BUNGE')) return 'BUNGE';
  if (c.includes('VITERRA')) return 'VITERRA';
  if (c.includes('CARGILL')) return 'CARGILL';
  if (c.includes('AMAGGI')) return 'AMAGGI';
  if (c.includes('HIDROVIAS')) return 'HIDROVIAS';
  if (!String(cliente || '').trim()) return 'SEM CLIENTE';
  return String(cliente || 'SEM CLIENTE').trim();
}

function isClienteMistoLabel(cliente) {
  return (
    String(cliente || '')
      .toUpperCase()
      .includes('MISTA') ||
    String(cliente || '')
      .toUpperCase()
      .includes('MISTO')
  );
}

function getClientesResumoBase() {
  const bases = [];
  clientes.forEach((cliente) => {
    const base = getClienteBase(cliente);
    if (
      base &&
      base !== 'A DEFINIR' &&
      base !== 'SEM CLIENTE' &&
      !bases.includes(base)
    )
      bases.push(base);
  });
  return bases.length
    ? bases
    : ['ADM', 'BUNGE', 'VITERRA', 'CARGILL', 'AMAGGI', 'HIDROVIAS'];
}

function buildMetrics(rows) {
  const total = rows.reduce((acc, r) => acc + Number(r.peso || 0), 0);
  const nfe = rows.reduce((acc, r) => acc + Number(r.qtdNfe || 0), 0);
  const porStatusBalsa = statusBalsaOptions.reduce((acc, status) => {
    acc[status] = rows.filter(
      (r) =>
        (r.statusBalsa ||
          (Number(r.peso || 0) > 0 ? 'FATURADA' : 'EM CARREGAMENTO')) === status
    ).length;
    return acc;
  }, {});
  const byClient = getClientesResumoBase().map((cliente) => {
    const rowsCliente = rows.filter(
      (r) => getClienteBase(r.cliente) === cliente
    );
    return {
      cliente,
      total: rowsCliente.reduce((acc, r) => acc + Number(r.peso || 0), 0),
      qtd: rowsCliente.length,
    };
  });
  return {
    total,
    nfe,
    byClient,
    balsas: countPhysicalBalsas(rows),
    lancamentos: rows.length,
    porStatusBalsa,
  };
}

function Card({ children, className = '' }) {
  return (
    <div
      className={`rounded-3xl bg-white shadow-sm border border-slate-200 ${className}`}
    >
      {children}
    </div>
  );
}

function Kpi({ title, value, desc, icon: Icon }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
          <p className="mt-1 text-xs text-slate-500">{desc}</p>
        </div>
        <div className="rounded-2xl bg-cyan-50 p-3 text-[#007BAF]">
          <Icon size={22} />
        </div>
      </div>
    </Card>
  );
}

function Inicio({
  metrics,
  geralMetrics,
  user,
  setUser,
  setActive,
  currentComboio,
  comboios,
  openComboio,
}) {
  const atual = comboios.find(
    (c) => String(c.comboio) === String(currentComboio)
  );
  return (
    <div className="space-y-6">
      <datalist id="balsas-cadastro-list">
        {getBalsaCadastroList().map((item) => (
          <option
            key={`${item.codigo}-${item.codigoInterno}-${item.romano}`}
            value={item.codigo}
            label={`${item.codigo} · ${item.tipo || 'TIPO'}`}
          />
        ))}
      </datalist>
      <div className="rounded-[2rem] bg-gradient-to-br from-[#007BAF] to-[#073B4C] p-8 text-white shadow-xl">
        <div className="max-w-4xl">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-100">
            Sistema Web
          </p>
          <h2 className="mt-3 text-4xl font-black">
            Faturamento Gestão Unificada
          </h2>
          <p className="mt-4 text-cyan-50 text-lg">
            Agora o sistema permite editar lançamento, alterar dados de
            balsa/faturamento, consultar comboio atual e acessar comboios
            antigos sem depender de abas estáticas.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
          <Kpi
            title="Comboio selecionado"
            value={currentComboio}
            desc={atual?.status || 'Em andamento'}
            icon={Ship}
          />
          <Kpi
            title="Balsas do comboio"
            value={metrics.balsas}
            desc="Registros filtrados"
            icon={Layers}
          />
          <Kpi
            title="Peso do comboio"
            value={formatWeight(metrics.total)}
            desc="Volume consolidado"
            icon={PackageCheck}
          />
          <Kpi
            title="Base geral"
            value={geralMetrics.balsas}
            desc="Todos os comboios"
            icon={Database}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-2">
          <h3 className="text-xl font-bold">Acesso do usuário</h3>
          <p className="mt-1 text-sm text-slate-500">
            Equivalente à tela INÍCIO da planilha, mas preparado para login,
            histórico de alteração e permissões.
          </p>
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="Matrícula"
              value={user.matricula}
              onChange={(v) => setUser({ ...user, matricula: v })}
            />
            <Input
              label="Nome completo"
              value={user.nome}
              onChange={(v) =>
                setUser({
                  ...user,
                  nome: v,
                  primeiroNome: v.split(' ')[0] || v,
                })
              }
            />
            <Input
              label="Primeiro nome"
              value={user.primeiroNome}
              onChange={(v) => setUser({ ...user, primeiroNome: v })}
            />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => setActive('form')}
              className="rounded-xl bg-[#007BAF] px-5 py-3 text-sm font-bold text-white flex items-center gap-2"
            >
              <Plus size={16} />
              Novo faturamento
            </button>
            <button
              onClick={() => setActive('bd')}
              className="rounded-xl border px-5 py-3 text-sm font-bold flex items-center gap-2"
            >
              <Edit size={16} />
              Editar lançamentos
            </button>
            <button
              onClick={() => setActive('comboio')}
              className="rounded-xl border px-5 py-3 text-sm font-bold flex items-center gap-2"
            >
              <Clock size={16} />
              Consultar comboios
            </button>
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="text-xl font-bold">Comboios recentes</h3>
          <div className="mt-4 space-y-3 text-sm">
            {comboios.slice(0, 5).map((c) => (
              <button
                key={c.comboio}
                onClick={() => openComboio(c.comboio)}
                className="w-full flex items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-left hover:bg-cyan-50"
              >
                <div>
                  <div className="font-black">Comboio {c.comboio}</div>
                  <div className="text-xs text-slate-500">
                    {c.balsas} balsas · {formatWeight(c.peso)}
                  </div>
                </div>
                <span className="rounded-full bg-white px-2 py-1 text-xs font-bold text-[#007BAF]">
                  {c.status}
                </span>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  type = 'text',
  placeholder = '',
  readOnly = false,
  listId = '',
}) {
  return (
    <label className="block">
      <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
        {label}
      </span>
      <input
        type={type}
        value={value ?? ''}
        placeholder={placeholder}
        readOnly={readOnly}
        list={listId || undefined}
        onChange={(e) => onChange(e.target.value)}
        className={`mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#007BAF] focus:ring-4 focus:ring-cyan-100 ${
          readOnly ? 'bg-slate-100' : 'bg-white'
        }`}
      />
    </label>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
        {label}
      </span>
      <select
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#007BAF] focus:ring-4 focus:ring-cyan-100"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function appendOrigemValue(current, origem) {
  const value = String(origem || '').trim();
  if (!value) return current || '';
  const partes = String(current || '')
    .split(String.fromCharCode(10))
    .join(',')
    .split(';')
    .join(',')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  const exists = partes.some(
    (item) => item.toUpperCase() === value.toUpperCase()
  );
  const next = exists ? partes : [...partes, value];
  return next.join(', ');
}

function OrigemSuggestions({ value, onChange }) {
  const [selected, setSelected] = useState('');

  function addOrigem(origem) {
    if (!origem) return;
    onChange(appendOrigemValue(value, origem));
    setSelected('');
  }

  return (
    <div className="mt-2 rounded-2xl border border-cyan-100 bg-cyan-50 p-3">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <p className="text-xs font-bold text-[#007BAF]">Sugestões de origem</p>
        <select
          value={selected}
          onChange={(e) => addOrigem(e.target.value)}
          className="rounded-xl border border-cyan-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 outline-none focus:border-[#007BAF] focus:ring-4 focus:ring-cyan-100"
        >
          <option value="">Selecionar origem...</option>
          {origens.map((origem) => (
            <option key={origem} value={origem}>
              {origem}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-2 flex flex-wrap gap-2">
        {origens.map((origem) => (
          <button
            key={origem}
            type="button"
            onClick={() => addOrigem(origem)}
            className="rounded-full border border-cyan-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-700 hover:border-[#007BAF] hover:text-[#007BAF]"
          >
            {origem}
          </button>
        ))}
      </div>
    </div>
  );
}

function ComboioPositionSelector({
  formacao,
  seq,
  linha,
  fileira,
  onChange,
  rows = [],
  editingId = null,
}) {
  const { linhas, fileiras } = getGridDimensions(formacao);
  const current = getPositionFromSeq(seq, formacao);
  const selectedLinha = Number(linha || current.linha);
  const selectedFileira = Number(fileira || current.fileira);
  const posicaoNautica = getPosicaoNautica(
    selectedLinha,
    selectedFileira,
    formacao
  );

  const occupiedMap = useMemo(() => {
    const map = new Map();
    rows.forEach((row) => {
      if (!row.seq) return;
      const pos =
        row.linhaComboio && row.fileiraComboio
          ? {
              linha: Number(row.linhaComboio),
              fileira: Number(row.fileiraComboio),
            }
          : getPositionFromSeq(row.seq, row.formacaoComboio || formacao);
      const key = getPositionKey(pos.linha, pos.fileira);
      const previous = map.get(key);
      const previousRows =
        previous?.partesFaturamento || (previous ? [previous] : []);
      map.set(key, buildPhysicalDisplayRow([...previousRows, row]));
    });
    return map;
  }, [rows, formacao]);

  const ocupadas = occupiedMap.size;
  const previstas = Number(formacao) || linhas * fileiras;
  const vazias = Math.max(0, previstas - ocupadas);
  const progresso = Math.min(100, (ocupadas / Math.max(1, previstas)) * 100);
  const atlasStart =
    fileiras % 2 === 0 ? Math.floor(fileiras / 2) : Math.ceil(fileiras / 2);
  const atlasSpan = fileiras % 2 === 0 ? 2 : 1;

  function isSameEditingRow(occupied) {
    if (!occupied || !editingId) return false;
    if (String(occupied.id || '') === String(editingId || '')) return true;
    return Boolean(
      occupied.partesFaturamento?.some(
        (parte) => String(parte.id || '') === String(editingId || '')
      )
    );
  }

  function selectPosition(l, f) {
    const key = getPositionKey(l, f);
    const occupied = occupiedMap.get(key);
    const isBlocked = occupied && !isSameEditingRow(occupied);
    if (isBlocked) return;

    onChange({
      seq: getSeqFromPosition(l, f, formacao),
      linhaComboio: l,
      fileiraComboio: f,
      posicaoNautica: getPosicaoNautica(l, f, formacao),
    });
  }

  function renderPositionCard(l, f) {
    const pos = getSeqFromPosition(l, f, formacao);
    const active = selectedLinha === l && selectedFileira === f;
    const key = getPositionKey(l, f);
    const occupied = occupiedMap.get(key);
    const isOccupied = Boolean(occupied);
    const isBlocked = isOccupied && !isSameEditingRow(occupied);
    const nomeBalsa = getBalsaNomePrincipal(occupied);
    const statusBalsa =
      occupied?.statusBalsa ||
      (Number(occupied?.peso || 0) > 0 ? 'FATURADA' : 'EM CARREGAMENTO');
    const clienteVisual = getClienteVisual(occupied?.cliente);
    const alertInfo = getBalsaAlertInfo(occupied);

    let cardClass =
      'border-white/35 bg-white/10 text-white hover:bg-white/20 hover:border-white/50';
    if (isOccupied && statusBalsa === 'EM CARREGAMENTO')
      cardClass =
        'bg-amber-50 text-amber-950 border-amber-300 hover:bg-amber-100';
    if (isOccupied && statusBalsa === 'CARREGADA')
      cardClass = 'bg-blue-50 text-blue-950 border-blue-300 hover:bg-blue-100';
    if (isOccupied && statusBalsa === 'AGUARDANDO FATURAMENTO')
      cardClass =
        'bg-violet-50 text-violet-950 border-violet-300 hover:bg-violet-100';
    if (isOccupied && statusBalsa === 'FATURADA')
      cardClass = `${clienteVisual.bg} ${clienteVisual.text} ${clienteVisual.border} hover:opacity-95 ${clienteVisual.ring}`;
    if (
      isOccupied &&
      (statusBalsa === 'PENDENTE' || statusBalsa === 'CANCELADA')
    )
      cardClass = 'bg-red-50 text-red-950 border-red-300 hover:bg-red-100';
    if (isBlocked) cardClass += ' cursor-not-allowed opacity-90';
    if (active)
      cardClass =
        'bg-gradient-to-br from-[#0C8BD8] to-[#006DB0] text-white border-cyan-200 ring-2 ring-inset ring-cyan-100/80 shadow-lg';

    return (
      <button
        key={`${l}-${f}`}
        type="button"
        onClick={() => selectPosition(l, f)}
        disabled={isBlocked}
        title={
          isBlocked
            ? `Posição ocupada por ${nomeBalsa}`
            : getPosicaoNautica(l, f, formacao)
        }
        className={`group relative flex h-[330px] min-h-[330px] max-h-[330px] w-[250px] min-w-[250px] flex-col overflow-hidden rounded-[40px] border-2 p-7 text-center transition-all shadow-xl shadow-slate-950/15 ${cardClass}`}
      >
        <div className="flex shrink-0 items-start justify-between gap-2">
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-black ${
              active
                ? 'bg-white text-[#007BAF]'
                : isOccupied
                ? 'bg-white/80 text-slate-800'
                : 'bg-white/20 text-white'
            }`}
          >
            {pos}
          </span>
          <span
            className={`rounded-full px-4 py-2 text-[13px] font-black ${
              active
                ? 'bg-white/15 text-white'
                : isOccupied
                ? 'bg-white/80 text-slate-500'
                : 'bg-white/15 text-white'
            }`}
          >
            L{l} · F{f}
          </span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-1 py-4">
          <BalsaTypeFrontShape
            row={occupied}
            isEmpty={!isOccupied}
            active={active}
          />
          <div
            className={`mt-8 min-h-[38px] w-full px-1 text-[21px] font-black leading-[1.35] ${
              active
                ? 'text-white'
                : isOccupied
                ? 'text-slate-900'
                : 'text-white'
            }`}
            title={isOccupied ? nomeBalsa || 'BALSA S/ NOME' : 'VAZIA'}
          >
            {isOccupied ? nomeBalsa || 'BALSA S/ NOME' : 'VAZIA'}
          </div>
          {!isOccupied && (
            <div
              className={`mt-3 min-h-[22px] w-full px-1 text-[15px] font-bold leading-[1.3] ${
                active ? 'text-cyan-50' : 'text-white/80'
              }`}
            >
              Clique para lançar
            </div>
          )}
        </div>

        <div className="flex min-h-[92px] shrink-0 flex-col items-center justify-end gap-4">
          {isOccupied ? (
            <>
              {occupied.faturamentoMisto ? (
                <span className="rounded-full border border-violet-200 bg-violet-50 px-2 py-1 text-[10px] font-black text-violet-700">
                  MISTO
                </span>
              ) : (
                <ClienteBadge cliente={occupied.cliente} compact />
              )}
              <span
                className={`max-w-full rounded-full px-5 py-2 text-[14px] font-black ${
                  active
                    ? 'bg-white/15 text-white'
                    : 'bg-emerald-100 text-emerald-700'
                }`}
              >
                {statusBalsa === 'FATURADA' ? 'FATURADA' : 'EM CARGA'}
              </span>
            </>
          ) : (
            <div
              className={`text-[11px] font-bold ${
                active ? 'text-cyan-50' : 'text-white/75'
              }`}
            >
              posição disponível
            </div>
          )}
        </div>
      </button>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-4 grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-3 items-start">
        <div>
          <span className="text-xs font-black uppercase tracking-wide text-slate-500">
            Sequência / posição da barcaça no comboio
          </span>
          <h4 className="mt-1 text-lg font-black text-slate-900">
            Mapa rápido da formação
          </h4>
          <p className="mt-1 text-sm text-slate-600">
            Formação {formacao} barcaças · {linhas} linhas x {fileiras} fileiras
            · posição selecionada: <b>{seq}</b>
          </p>
          <p className="text-sm text-slate-600">
            Posição náutica: <b>{posicaoNautica}</b>
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 rounded-2xl border border-cyan-100 bg-cyan-50 p-3 text-center text-xs">
          <div>
            <b className="block text-lg text-[#007BAF]">{previstas}</b>
            <span className="text-slate-500">previstas</span>
          </div>
          <div>
            <b className="block text-lg text-[#007BAF]">{ocupadas}</b>
            <span className="text-slate-500">ocupadas</span>
          </div>
          <div>
            <b className="block text-lg text-[#007BAF]">{vazias}</b>
            <span className="text-slate-500">vazias</span>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[32px] border border-cyan-900/10 bg-gradient-to-b from-[#075f74] via-[#0b8daa] to-[#064b5b] p-6 shadow-inner">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            background:
              'radial-gradient(circle at 15% 10%, white, transparent 16%), radial-gradient(circle at 85% 72%, white, transparent 18%)',
          }}
        />

        <div className="relative mb-5 flex items-center justify-center">
          <div className="rounded-full bg-white/15 px-6 py-2 text-center text-white backdrop-blur">
            <div className="text-2xl leading-none">⌃</div>
            <div className="text-sm font-black tracking-[0.22em]">PROA</div>
          </div>
        </div>

        <div className="relative grid grid-cols-[40px_1fr_40px] gap-4 items-center">
          <div className="flex justify-center">
            <div className="rotate-180 [writing-mode:vertical-rl] rounded-full bg-white/10 px-2 py-4 text-xs font-black tracking-[0.22em] text-white/90">
              BOMBORDO
            </div>
          </div>

          <div className="overflow-auto pb-2">
            <div
              className="mx-auto inline-grid gap-4"
              style={{ gridTemplateColumns: `repeat(${fileiras}, 250px)` }}
            >
              {Array.from({ length: fileiras }).map((_, fIndex) => (
                <div
                  key={`quick-top-${fIndex}`}
                  className="mb-1 text-center text-[11px] font-black uppercase tracking-wide text-cyan-50/90"
                >
                  Fileira {fIndex + 1}
                </div>
              ))}

              {Array.from({ length: linhas }).map((_, lIndex) =>
                Array.from({ length: fileiras }).map((__, fIndex) =>
                  renderPositionCard(lIndex + 1, fIndex + 1)
                )
              )}

              <div
                className="mt-3 flex justify-center"
                style={{ gridColumn: `${atlasStart} / span ${atlasSpan}` }}
              >
                <div className="flex flex-col items-center">
                  <div className="rounded-full bg-white/15 px-5 py-2 text-center text-white backdrop-blur">
                    <div className="text-sm font-black tracking-[0.22em]">
                      POPA
                    </div>
                    <div className="text-2xl leading-none">⌄</div>
                  </div>
                  <div className="mt-4 rounded-[24px] border-2 border-slate-700 bg-slate-800 px-8 py-5 text-center text-white shadow-xl">
                    <div className="text-2xl">🚢</div>
                    <div className="text-[10px] uppercase tracking-wide text-slate-300">
                      Empurrador
                    </div>
                    <div className="text-sm font-black">ATLAS</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="[writing-mode:vertical-rl] rounded-full bg-white/10 px-2 py-4 text-xs font-black tracking-[0.22em] text-white/90">
              BORESTE
            </div>
          </div>
        </div>

        <div className="relative mt-5 h-3 overflow-hidden rounded-full bg-white/20">
          <div
            className="h-full rounded-full bg-white"
            style={{ width: `${progresso}%` }}
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
        <div className="rounded-2xl bg-cyan-50 border border-cyan-100 p-3">
          <b>Selecionada:</b> posição em azul forte.
        </div>
        <div className="rounded-2xl border border-cyan-100 bg-cyan-950/5 p-3">
          <b>Vazia:</b> transparente, igual ao mapa principal.
        </div>
        <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-3">
          <b>Preenchida:</b> já lançada no comboio.
        </div>
        <div className="rounded-2xl bg-amber-50 border border-amber-100 p-3">
          <b>Bloqueada:</b> ocupada por outra balsa.
        </div>
      </div>
    </div>
  );
}

function ComboioStatusResumo({ rows, form, metrics, arabico, update }) {
  const physicalRows = Array.from(getPhysicalBalsaGroups(rows).values()).map(
    buildPhysicalDisplayRow
  );
  const formacao = Number(
    form.formacaoComboio || inferFormacao(physicalRows.length || 25)
  );
  const nomeadas = physicalRows.filter(
    (row) => row.statusBalsa === 'NOMEADA'
  ).length;
  const emCarregamento = physicalRows.filter(
    (row) => row.statusBalsa === 'EM CARREGAMENTO'
  ).length;
  const carregadas = physicalRows.filter(
    (row) => row.statusBalsa === 'CARREGADA'
  ).length;
  const aguardando = physicalRows.filter(
    (row) => row.statusBalsa === 'AGUARDANDO FATURAMENTO'
  ).length;
  const faturadas = physicalRows.filter(
    (row) => row.statusBalsa === 'FATURADA'
  ).length;
  const ocupadas = physicalRows.length;
  const vazias = Math.max(0, formacao - ocupadas);
  const pesoLancado = rows.reduce((acc, row) => acc + Number(row.peso || 0), 0);
  const pesoFaturado = rows
    .filter((row) => row.statusBalsa === 'FATURADA')
    .reduce((acc, row) => acc + Number(row.peso || 0), 0);
  const clientesResumo = clientes
    .map((cliente) => {
      const todosCliente = rows.filter((row) => row.cliente === cliente);
      const faturadasCliente = todosCliente.filter(
        (row) => row.statusBalsa === 'FATURADA'
      );
      return {
        cliente,
        total: todosCliente.length,
        faturadas: faturadasCliente.length,
        peso: faturadasCliente.reduce(
          (acc, row) => acc + Number(row.peso || 0),
          0
        ),
      };
    })
    .filter((item) => item.total > 0 || item.faturadas > 0);

  return (
    <div className="space-y-4">
      <Card className="p-5 border-[#007BAF]/20">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-black uppercase tracking-wide text-slate-500">
              Resumo do comboio
            </p>
            <h3 className="mt-1 text-2xl font-black text-[#007BAF]">
              Comboio {form.comboio}
            </h3>
            <p className="text-xs text-slate-500">
              Formação prevista: {formacao} barcaças
            </p>
          </div>
          <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-black text-[#007BAF]">
            {form.statusComboio || 'ATUAL'}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-slate-50 p-3">
            <p className="text-xs font-bold text-slate-500">Previstas</p>
            <p className="text-2xl font-black">{formacao}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-3">
            <p className="text-xs font-bold text-slate-500">Ocupadas</p>
            <p className="text-2xl font-black">{ocupadas}</p>
          </div>
          <div className="rounded-2xl bg-slate-50 p-3">
            <p className="text-xs font-bold text-slate-500">Vazias</p>
            <p className="text-2xl font-black">{vazias}</p>
          </div>
          <div className="rounded-2xl bg-orange-50 p-3">
            <p className="text-xs font-bold text-orange-700">Nomeadas</p>
            <p className="text-2xl font-black text-orange-800">{nomeadas}</p>
          </div>
          <div className="rounded-2xl bg-amber-50 p-3">
            <p className="text-xs font-bold text-amber-700">Em carregamento</p>
            <p className="text-2xl font-black text-amber-800">
              {emCarregamento}
            </p>
          </div>
          <div className="rounded-2xl bg-blue-50 p-3">
            <p className="text-xs font-bold text-blue-700">Carregadas</p>
            <p className="text-2xl font-black text-blue-800">{carregadas}</p>
          </div>
          <div className="rounded-2xl bg-violet-50 p-3">
            <p className="text-xs font-bold text-violet-700">
              Aguard. faturamento
            </p>
            <p className="text-2xl font-black text-violet-800">{aguardando}</p>
          </div>
          <div className="rounded-2xl bg-emerald-50 p-3">
            <p className="text-xs font-bold text-emerald-700">Faturadas</p>
            <p className="text-2xl font-black text-emerald-800">{faturadas}</p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3">
          <div className="rounded-2xl bg-slate-50 p-3 text-sm">
            <b>Peso lançado:</b> {formatWeight(pesoLancado)}
            <br />
            <b>Peso faturado:</b> {formatWeight(pesoFaturado)}
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-slate-50 p-3">
          <div className="flex justify-between text-xs font-bold text-slate-500">
            <span>Avanço operacional</span>
            <span>
              {ocupadas}/{formacao}
            </span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-white">
            <div
              className="h-full rounded-full bg-[#007BAF]"
              style={{
                width: `${Math.min(
                  100,
                  (ocupadas / Math.max(1, formacao)) * 100
                )}%`,
              }}
            />
          </div>
        </div>
      </Card>

      <Card className="p-5">
        <h4 className="text-sm font-black uppercase tracking-wide text-slate-600">
          Resumo por cliente
        </h4>
        <div className="mt-4 space-y-3">
          {clientesResumo.length === 0 && (
            <p className="text-sm text-slate-500">
              Nenhuma balsa lançada ainda.
            </p>
          )}
          {clientesResumo.map((item) => (
            <div
              key={item.cliente}
              className="rounded-2xl border border-slate-100 bg-slate-50 p-3"
            >
              <div className="flex items-center justify-between gap-3">
                <b className="text-sm">{item.cliente}</b>
                <span className="rounded-full bg-white px-2 py-1 text-xs font-black text-[#007BAF]">
                  {item.faturadas} faturada(s) / {item.total} lançada(s)
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                Peso faturado: {formatWeight(item.peso)}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-5">
        <h4 className="text-sm font-black uppercase tracking-wide text-slate-600">
          Conferência do lançamento
        </h4>
        <div className="mt-4 grid grid-cols-1 gap-4">
          <Input
            label="Resultado arábico"
            value={arabico}
            onChange={() => {}}
            readOnly
          />
          <div className="rounded-2xl bg-cyan-50 p-3 text-sm">
            <b>Posição:</b> {form.posicaoNautica || '-'}
            <br />
            <b>Linha/Fileira:</b> L{form.linhaComboio || '-'} / F
            {form.fileiraComboio || '-'}
          </div>
        </div>
      </Card>
    </div>
  );
}

function parsePesoInput(value) {
  return (
    Number(
      String(value || '')
        .replace(/\./g, '')
        .replace(',', '.')
    ) || 0
  );
}

function createMistoPart(cliente, base = {}) {
  return {
    id: base.id || '',
    cliente: cliente || base.cliente || 'A DEFINIR',
    peso: base.peso || '',
    nfs: base.nfs || '',
    qtdNfe: base.qtdNfe || '',
    origem: base.origem || '',
    faturista: base.faturista || '',
  };
}

function ensureMistoParts(form, user = {}) {
  const current = Array.isArray(form.partesMisto) ? form.partesMisto : [];
  const basePart = {
    origem: form.origem || '',
    faturista: form.faturista || user.primeiroNome || '',
  };
  if (current.length >= 2) {
    return current
      .slice(0, 2)
      .map((part, index) =>
        createMistoPart(
          part.cliente || (index === 0 ? 'ADM MISTA' : 'BUNGE MISTA'),
          { ...basePart, ...part }
        )
      );
  }
  return [
    createMistoPart(
      form.cliente && form.cliente !== 'ADM' ? form.cliente : 'ADM MISTA',
      {
        ...basePart,
        peso: form.peso || '',
        nfs: form.nfs || '',
        qtdNfe: form.qtdNfe || '',
      }
    ),
    createMistoPart('BUNGE MISTA', basePart),
  ];
}

function blankForm(user, currentComboio, rows) {
  const quantidadeFisica = countPhysicalBalsas(rows);
  const formacaoPadrao =
    rows[0]?.formacaoComboio || inferFormacao(quantidadeFisica || 25);
  const sequencias = rows.map((row) => Number(row.seq) || 0);
  const proximaSeq = (Math.max(0, ...sequencias) || quantidadeFisica) + 1;
  const posicaoPadrao = getPositionFromSeq(proximaSeq, formacaoPadrao);
  return {
    comboio: currentComboio || '72',
    empurrador: rows[0]?.empurrador || '128 - 7049',
    vistoria: rows[0]?.vistoria || '45-001036',
    fimViagem: '',
    saidaMir: rows[0]?.saidaMir || '2025-11-10T05:55',
    statusComboio: rows[0]?.statusComboio || 'ATUAL',
    statusBalsa: 'EM CARREGAMENTO',
    formacaoComboio: formacaoPadrao,
    linhaComboio: posicaoPadrao.linha,
    fileiraComboio: posicaoPadrao.fileira,
    posicaoNautica: getPosicaoNautica(
      posicaoPadrao.linha,
      posicaoPadrao.fileira,
      formacaoPadrao
    ),
    data: new Date().toISOString().slice(0, 10),
    controle: '',
    osHidroviaria: '',
    tipo: 'CARREG.',
    seq: proximaSeq,
    romano: '',
    codigo: '',
    peso: '',
    produto: 'MILHO',
    cliente: 'ADM',
    nfs: '',
    destino: 'TGPM',
    mdf: '',
    terminal: 'F17',
    faturista: user.primeiroNome || '',
    qtdNfe: '',
    origem: '',
    lacres: '',
    faturamentoMisto: false,
    pesoTotalBalsa: '',
    partesMisto: [
      createMistoPart('ADM MISTA', {
        destino: 'TGPM',
        faturista: user.primeiroNome || '',
      }),
      createMistoPart('BUNGE MISTA', {
        destino: 'TGPM',
        faturista: user.primeiroNome || '',
      }),
    ],
  };
}

function FormSectionHeader({ number, title, desc, tone = 'cyan' }) {
  const toneClass =
    tone === 'violet'
      ? 'bg-violet-50 text-violet-700 border-violet-100'
      : tone === 'amber'
      ? 'bg-amber-50 text-amber-700 border-amber-100'
      : 'bg-cyan-50 text-[#007BAF] border-cyan-100';
  return (
    <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
      <div className="flex items-start gap-3">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-2xl border text-sm font-black ${toneClass}`}
        >
          {number}
        </span>
        <div>
          <h4 className="text-sm font-black uppercase tracking-wide text-slate-800">
            {title}
          </h4>
          {desc && <p className="mt-0.5 text-xs text-slate-500">{desc}</p>}
        </div>
      </div>
    </div>
  );
}

function InfoTile({ title, value, desc, tone = 'cyan' }) {
  const classes =
    tone === 'violet'
      ? 'bg-violet-50 text-violet-800 border-violet-100'
      : tone === 'amber'
      ? 'bg-amber-50 text-amber-800 border-amber-100'
      : tone === 'cyan'
      ? 'bg-cyan-50 text-cyan-800 border-cyan-100'
      : 'bg-slate-50 text-slate-800 border-slate-100';
  return (
    <div className={`rounded-2xl border p-4 ${classes}`}>
      <p className="text-[11px] font-black uppercase tracking-wide opacity-70">
        {title}
      </p>
      <p className="mt-1 truncate text-xl font-black">{value || '-'}</p>
      {desc && <p className="mt-1 text-xs opacity-70">{desc}</p>}
    </div>
  );
}

function FormFaturamento({
  onSave,
  onUpdate,
  rows,
  metrics,
  user,
  currentComboio,
  editingRow,
  clearEditing,
}) {
  const [form, setForm] = useState(() =>
    editingRow ? { ...editingRow } : blankForm(user, currentComboio, rows)
  );
  const [saveFeedback, setSaveFeedback] = useState('');
  const [balsaSuggestions, setBalsaSuggestions] = useState([]);
  const [empurradorSuggestions, setEmpurradorSuggestions] = useState([]);

  useEffect(() => {
    setForm(
      editingRow ? { ...editingRow } : blankForm(user, currentComboio, rows)
    );
  }, [editingRow, currentComboio]);

  const arabico = useMemo(() => romanToArabic(form.romano), [form.romano]);
  const partesMisto = useMemo(
    () => ensureMistoParts(form, user),
    [
      form.partesMisto,
      form.destino,
      form.origem,
      form.lacres,
      form.faturista,
      form.cliente,
      form.peso,
      form.nfs,
      form.mdf,
      form.qtdNfe,
      user.primeiroNome,
    ]
  );
  const pesoNumber = parsePesoInput(form.peso);
  const isEditing = Boolean(editingRow?.id);
  const partesMesmoGrupoMisto = useMemo(() => {
    const preview = {
      ...form,
      grupoBalsaId: form.grupoBalsaId || getPhysicalBalsaKey(form),
    };
    const key = preview.grupoBalsaId || getPhysicalBalsaKey(preview);
    return rows.filter(
      (row) =>
        String(row.id || '') !== String(form.id || '') &&
        String(row.grupoBalsaId || getPhysicalBalsaKey(row)) === String(key)
    );
  }, [
    rows,
    form.comboio,
    form.seq,
    form.codigo,
    form.codigoInternoBalsa,
    form.romano,
    form.id,
    form.grupoBalsaId,
  ]);
  const pesoPartesDoFormulario = form.faturamentoMisto
    ? partesMisto.reduce((acc, parte) => acc + parsePesoInput(parte.peso), 0)
    : pesoNumber;
  const pesoPartesMisto =
    partesMesmoGrupoMisto.reduce((acc, row) => acc + Number(row.peso || 0), 0) +
    pesoPartesDoFormulario;
  const pesoTotalBalsaNumber = parsePesoInput(form.pesoTotalBalsa);
  const diferencaMisto =
    form.faturamentoMisto && pesoTotalBalsaNumber
      ? pesoTotalBalsaNumber - pesoPartesMisto
      : 0;
  const formacaoAtual = Number(
    form.formacaoComboio || inferFormacao(rows.length || 25)
  );
  const ocupadasAtual = countPhysicalBalsas(rows);
  const selectedClienteVisual = getClienteVisual(
    form.faturamentoMisto ? 'MISTO' : form.cliente
  );
  const preenchimentoEssencial = [
    form.comboio,
    form.seq,
    form.codigo || form.codigoInternoBalsa,
    form.produto,
    form.terminal,
    form.destino,
  ].filter(Boolean).length;
  const progressoEssencial = Math.round((preenchimentoEssencial / 6) * 100);

  function update(key, value) {
    setSaveFeedback('');
    setForm((old) => ({ ...old, [key]: value }));
  }

  function setTipoFaturamento(value) {
    setSaveFeedback('');
    setForm((old) => {
      const misto = value === 'MISTO';
      const partes = ensureMistoParts(old, user).map((parte, index) => ({
        ...parte,
        cliente: isClienteMistoLabel(parte.cliente)
          ? parte.cliente
          : index === 0
          ? 'ADM MISTA'
          : 'BUNGE MISTA',
      }));
      return {
        ...old,
        faturamentoMisto: misto,
        pesoTotalBalsa: misto ? old.pesoTotalBalsa || old.peso || '' : '',
        partesMisto: misto ? partes : old.partesMisto,
      };
    });
  }

  function updateParteMisto(index, key, value) {
    setSaveFeedback('');
    setForm((old) => {
      const partes = ensureMistoParts(old, user);
      partes[index] = { ...partes[index], [key]: value };
      return { ...old, partesMisto: partes };
    });
  }

  function updateBalsaField(key, value) {
    setSaveFeedback('');
    setForm((old) => ({ ...old, [key]: value }));
    setBalsaSuggestions(getBalsaSuggestions(value, 10));
  }

  function aplicarSugestaoBalsa(item) {
    setSaveFeedback('');
    setForm((old) => ({
      ...old,
      codigo: item.codigo || old.codigo,
      romano: item.romano || old.romano,
      codigoInternoBalsa: item.codigoInterno || old.codigoInternoBalsa,
      tipoBalsa: item.tipo || old.tipoBalsa,
    }));
    setBalsaSuggestions([]);
  }

  function updateEmpurradorField(value) {
    setSaveFeedback('');
    setForm((old) => ({ ...old, empurrador: value }));
    setEmpurradorSuggestions(getEmpurradorSuggestions(value));
  }

  function aplicarSugestaoEmpurrador(item) {
    setSaveFeedback('');
    setForm((old) => ({
      ...old,
      empurrador: item.label || old.empurrador,
      empurradorNumero: item.numero || old.empurradorNumero,
      empurradorCodigo: item.codigo || old.empurradorCodigo,
      empurradorRomano: item.romano || old.empurradorRomano,
    }));
    setEmpurradorSuggestions([]);
  }

  function updatePosition(position) {
    setForm((old) => ({
      ...old,
      ...position,
      posicaoNautica:
        position.posicaoNautica ||
        getPosicaoNautica(
          position.linhaComboio,
          position.fileiraComboio,
          old.formacaoComboio
        ),
    }));
  }

  function updateFormacao(value) {
    const pos = getPositionFromSeq(form.seq, value);
    setForm((old) => ({
      ...old,
      formacaoComboio: value,
      linhaComboio: pos.linha,
      fileiraComboio: pos.fileira,
      posicaoNautica: getPosicaoNautica(pos.linha, pos.fileira, value),
    }));
  }

  function applyPastedRow(text) {
    const raw = String(text || '').trim();
    if (!raw) return;

    function parseClipboardLine(input) {
      const delimiter =
        input.indexOf(String.fromCharCode(9)) >= 0
          ? String.fromCharCode(9)
          : ';';
      const result = [];
      let current = '';
      let inQuotes = false;
      const LF = String.fromCharCode(10);
      const CR = String.fromCharCode(13);

      for (let i = 0; i < input.length; i++) {
        const char = input[i];
        const nextChar = input[i + 1];

        if (char === '"') {
          if (inQuotes && nextChar === '"') {
            current += '"';
            i++;
          } else {
            inQuotes = !inQuotes;
          }
          continue;
        }

        if (!inQuotes && char === delimiter) {
          result.push(current);
          current = '';
          continue;
        }

        if (!inQuotes && (char === LF || char === CR)) {
          if (current.trim() || result.length) break;
          continue;
        }

        current += char;
      }

      result.push(current);
      return result;
    }

    const LF = String.fromCharCode(10);
    const CR = String.fromCharCode(13);
    const values = parseClipboardLine(raw);
    const clean = values.map((v) =>
      String(v || '')
        .split(CR + LF)
        .join(LF)
        .split(CR)
        .join(LF)
        .trim()
    );
    const next = { ...form };

    const fixedFields = [
      'data',
      'controle',
      'osHidroviaria',
      'seq',
      'romano',
      'codigo',
      'peso',
      'produto',
      'cliente',
      'nfs',
      'destino',
      'mdf',
      'terminal',
      'faturista',
      'qtdNfe',
    ];

    fixedFields.forEach((field, index) => {
      if (clean[index] !== undefined && clean[index] !== '')
        next[field] = clean[index];
    });

    const extras = clean
      .slice(fixedFields.length)
      .filter((item) => item !== '');
    if (extras.length === 1) {
      next.origem = extras[0];
    } else if (extras.length > 1) {
      next.origem = extras.slice(0, -1).join(LF);
      next.lacres = extras[extras.length - 1];
    }

    if (next.seq) {
      const pos = getPositionFromSeq(
        next.seq,
        next.formacaoComboio || form.formacaoComboio
      );
      next.linhaComboio = pos.linha;
      next.fileiraComboio = pos.fileira;
      next.posicaoNautica = getPosicaoNautica(
        pos.linha,
        pos.fileira,
        next.formacaoComboio || form.formacaoComboio
      );
    }

    setForm(next);
  }

  function getRequiredIssues(status) {
    const issues = [];
    const value = (key) => String(form[key] ?? '').trim();

    if (!value('comboio')) issues.push('Comboio');
    if (!value('seq')) issues.push('Sequência');
    if (!value('produto')) issues.push('Produto');
    if (!value('terminal')) issues.push('Terminal');
    if (!value('codigo') && !value('codigoInternoBalsa'))
      issues.push('Barcaça ou Código interno');

    if (form.faturamentoMisto) {
      if (status === 'FATURADA') {
        if (!value('destino')) issues.push('Destino da barcaça');
        if (!value('lacres')) issues.push('Lacres da barcaça');
      }

      partesMisto.forEach((parte, index) => {
        const prefix = `Parte ${index + 1}`;
        if (!String(parte.cliente || '').trim())
          issues.push(`${prefix}: Cliente`);

        if (status === 'FATURADA') {
          if (!parsePesoInput(parte.peso)) issues.push(`${prefix}: Peso`);
          if (!String(parte.nfs || '').trim()) issues.push(`${prefix}: CT-e`);
          if (!String(parte.origem || '').trim())
            issues.push(`${prefix}: Origem`);
          if (!String(parte.faturista || '').trim())
            issues.push(`${prefix}: Faturista`);
        }
      });
      return issues;
    }

    if (!value('cliente')) issues.push('Cliente');

    if (status === 'FATURADA') {
      if (!pesoNumber || pesoNumber <= 0) issues.push('Peso');
      if (!value('nfs')) issues.push('CT-e');
      if (!value('destino')) issues.push('Destino');
      if (!value('origem')) issues.push('Origem');
      if (!value('lacres')) issues.push('Lacres');
      if (!value('faturista')) issues.push('Faturista');
    }

    return issues;
  }

  async function save(statusOverride) {
    try {
      const finalStatusBalsa = statusOverride || form.statusBalsa || 'FATURADA';
      setSaveFeedback(
        `Salvando ${
          form.faturamentoMisto ? 'faturamento misto' : 'lançamento'
        } como ${finalStatusBalsa}...`
      );
      const validationIssues = getRequiredIssues(finalStatusBalsa);
      if (validationIssues.length) {
        const msg = `Não é possível salvar como ${finalStatusBalsa}. Preencha: ${validationIssues.join(
          ', '
        )}.`;
        setSaveFeedback(msg);
        alert(msg);
        return;
      }

      if (form.faturamentoMisto) {
        const partesParaSalvar = ensureMistoParts(form, user).map(
          (parte, index) => ({
            ...parte,
            cliente: parte.cliente || (index === 0 ? 'ADM' : 'BUNGE'),
            faturista:
              parte.faturista || form.faturista || user.primeiroNome || '',
          })
        );

        const somaPartesAtual = partesParaSalvar.reduce(
          (acc, parte) => acc + parsePesoInput(parte.peso),
          0
        );
        const pesoTotalFinal =
          parsePesoInput(form.pesoTotalBalsa) || somaPartesAtual;
        const diferencaFinal = pesoTotalFinal
          ? pesoTotalFinal - somaPartesAtual
          : 0;

        const avisosMisto = [];
        if (
          pesoTotalFinal > 0 &&
          Math.abs(diferencaFinal) > 0 &&
          finalStatusBalsa === 'FATURADA'
        ) {
          avisosMisto.push(
            `A soma das partes ficou diferente do peso total da barcaça. Diferença: ${formatWeight(
              diferencaFinal
            )}.`
          );
        }

        const baseId = String(form.id || `L${Date.now()}`)
          .split('_P')[0]
          .split('-P')[0];
        const grupoBalsaId =
          form.grupoBalsaId ||
          getPhysicalBalsaKey({
            ...form,
            codigo: form.codigo || `TBL ${arabico || form.romano}`,
          });

        const payloadsMistos = [];

        for (const [index, parte] of partesParaSalvar.entries()) {
          const pesoParte = parsePesoInput(parte.peso);
          const payload = {
            ...form,
            ...parte,
            mdf: form.mdf || '',
            lacres: form.lacres || '',
            destino: form.destino || '',
            arabico,
            peso:
              finalStatusBalsa === 'EM CARREGAMENTO'
                ? pesoParte || 0
                : pesoParte,
            statusBalsa: finalStatusBalsa,
            codigo: form.codigo || `TBL ${arabico || form.romano}`,
            produto: form.produto,
            terminal: form.terminal,
            faturamentoMisto: true,
            parteMisto: index + 1,
            totalPartesMisto: partesParaSalvar.length,
            pesoTotalBalsa: String(pesoTotalFinal || form.pesoTotalBalsa || ''),
            grupoBalsaId,
            id: parte.id || `${baseId}_P${index + 1}`,
            posicaoNautica: getPosicaoNautica(
              Number(form.linhaComboio),
              Number(form.fileiraComboio),
              form.formacaoComboio
            ),
            atualizadoEm: new Date().toISOString(),
            atualizadoPor: user.primeiroNome || user.nome,
          };

          let duplicateIssues = [];
          try {
            duplicateIssues = getDuplicateIssues(rows, payload);
          } catch (dupError) {
            console.warn('Falha ao verificar duplicidade:', dupError);
            duplicateIssues = [];
          }

          if (duplicateIssues.length) {
            avisosMisto.push(
              `Parte ${index + 1}: ${duplicateIssues.slice(0, 5).join(' / ')}`
            );
          }

          payloadsMistos.push(payload);
        }

        if (!payloadsMistos.length) {
          setSaveFeedback(
            'Não foi possível salvar: nenhuma parte do faturamento misto foi montada.'
          );
          alert(
            'Não foi possível salvar: nenhuma parte do faturamento misto foi montada.'
          );
          return;
        }

        const saved = await onSave(payloadsMistos);
        if (saved === false) {
          setSaveFeedback(
            'Não foi possível salvar o faturamento misto. Verifique a mensagem de erro do banco online.'
          );
          return;
        }
        const avisoTexto = avisosMisto.length
          ? ` Atenção: ${avisosMisto.join(' | ')}`
          : '';
        setSaveFeedback(
          `Faturamento misto salvo com sucesso. Foram geradas ${payloadsMistos.length} linhas, uma para cada cliente.${avisoTexto}`
        );
        alert(
          `Faturamento misto salvo com sucesso. Foram geradas ${payloadsMistos.length} linhas, uma para cada cliente.`
        );
        setForm(blankForm(user, form.comboio, rows));
        return;
      }

      let duplicateIssues = [];
      try {
        duplicateIssues = getDuplicateIssues(rows, {
          ...form,
          statusBalsa: finalStatusBalsa,
        });
      } catch (dupError) {
        console.warn('Falha ao verificar duplicidade:', dupError);
        duplicateIssues = [];
      }

      if (duplicateIssues.length) {
        const ok = window.confirm(
          `Atenção: possíveis duplicidades encontradas:${String.fromCharCode(
            10
          )}${String.fromCharCode(10)}${duplicateIssues
            .slice(0, 10)
            .join(String.fromCharCode(10))}${String.fromCharCode(
            10
          )}${String.fromCharCode(10)}Deseja salvar mesmo assim?`
        );
        if (!ok) return;
      }

      const payload = {
        ...form,
        arabico,
        peso:
          finalStatusBalsa === 'EM CARREGAMENTO' ? pesoNumber || 0 : pesoNumber,
        statusBalsa: finalStatusBalsa,
        codigo: form.codigo || `TBL ${arabico || form.romano}`,
        faturamentoMisto: false,
        pesoTotalBalsa: '',
        grupoBalsaId: getPhysicalBalsaKey(form),
        id: form.id || `L${Date.now()}`,
        posicaoNautica: getPosicaoNautica(
          Number(form.linhaComboio),
          Number(form.fileiraComboio),
          form.formacaoComboio
        ),
        atualizadoEm: new Date().toISOString(),
        atualizadoPor: user.primeiroNome || user.nome,
      };

      if (isEditing) {
        await onUpdate(payload);
        setSaveFeedback('Alteração salva com sucesso.');
      } else {
        await onSave(payload);
        setSaveFeedback('Lançamento salvo com sucesso.');
      }

      setForm(blankForm(user, payload.comboio, rows));
    } catch (error) {
      console.error('Erro ao salvar lançamento:', error);
      const msg = `Erro ao salvar. Detalhe: ${error?.message || error}`;
      setSaveFeedback(msg);
      alert(msg);
    }
  }

  function saveEmCarregamento() {
    save('EM CARREGAMENTO');
  }

  function saveFaturada() {
    save('FATURADA');
  }

  function cancelEdit() {
    clearEditing();
    setForm(blankForm(user, currentComboio, rows));
  }

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden border-0 shadow-lg shadow-slate-900/5">
        <div
          className={`${
            isEditing
              ? 'bg-gradient-to-r from-amber-600 to-orange-500'
              : 'bg-gradient-to-r from-[#073B4C] via-[#007BAF] to-[#009EE2]'
          } px-6 py-5 text-white flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between`}
        >
          <div>
            <h2 className="text-xl font-black">
              {isEditing
                ? 'ALTERAR FATURAMENTO / BARCAÇA'
                : 'RELATÓRIO DE FATURAMENTO DIÁRIO - MIRITITUBA'}
            </h2>
            <p className="text-sm text-white/80">
              {isEditing
                ? `Editando lançamento ${form.id}`
                : `Novo lançamento no comboio ${form.comboio}`}
            </p>
          </div>
          <div className="text-right text-sm">
            <div>{APP_VERSION} Web</div>
            <div>{user.primeiroNome}</div>
          </div>
        </div>
        <div className="border-b border-slate-100 bg-slate-50/70 p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <InfoTile
              title="Comboio"
              value={form.comboio}
              desc={`Formação ${formacaoAtual} · ${ocupadasAtual} ocupadas`}
              tone="cyan"
            />
            <InfoTile
              title="Tipo"
              value={form.faturamentoMisto ? 'MISTO' : 'NORMAL'}
              desc={
                form.faturamentoMisto ? 'Partes por cliente' : 'Linha única'
              }
              tone={form.faturamentoMisto ? 'violet' : 'slate'}
            />
            <InfoTile
              title="Barcaça"
              value={form.codigo || form.codigoInternoBalsa || 'A definir'}
              desc={form.romano || form.tipoBalsa || 'Selecione por sugestão'}
              tone="slate"
            />
            <InfoTile
              title="Peso informado"
              value={formatWeight(
                form.faturamentoMisto ? pesoPartesDoFormulario : pesoNumber
              )}
              desc={`${progressoEssencial}% dados básicos`}
              tone="amber"
            />
          </div>
        </div>
        <div className="p-6">
          <FormSectionHeader
            number="1"
            title="Dados do comboio"
            desc="Informações gerais que serão repetidas para as barcaças deste comboio."
          />
          <div className="grid grid-cols-1 xl:grid-cols-6 gap-5">
            <Input
              label="Comboio"
              value={form.comboio}
              onChange={(v) => update('comboio', v)}
            />
            <Select
              label="Formação (barcaças)"
              value={form.formacaoComboio || inferFormacao(rows.length)}
              onChange={updateFormacao}
              options={formacoesComboio}
            />
            <Input
              label="Empurrador"
              value={form.empurrador}
              onChange={updateEmpurradorField}
              placeholder="Ex.: 128 ou 7049"
            />
            <Input
              label="Vistoria"
              value={form.vistoria}
              onChange={(v) => update('vistoria', v)}
            />
            <Input
              label="Saída de MIR"
              type="datetime-local"
              value={form.saidaMir}
              onChange={(v) => update('saidaMir', v)}
            />
            <Select
              label="Status do comboio"
              value={form.statusComboio || 'ATUAL'}
              onChange={(v) => update('statusComboio', v)}
              options={statusComboio}
            />
          </div>
        </div>
      </Card>

      <Card className="overflow-hidden border-0 shadow-lg shadow-slate-900/5">
        <div
          className={`border-b p-6 bg-gradient-to-br ${selectedClienteVisual.gradient} ${selectedClienteVisual.border}`}
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">
                {isEditing ? 'Editar dados da balsa' : 'Lançamento da balsa'}
              </h3>
              <p className="text-sm text-slate-500">
                Aqui você pode criar ou alterar dados de faturamento, barcaça,
                CT-e, MDF, lacres e terminal.
              </p>
              <div className="mt-2">
                <ClienteBadge cliente={form.cliente} />
              </div>
            </div>
            <div className="hidden md:block rounded-2xl bg-white/80 px-5 py-3 text-right">
              <div className="text-xs font-bold text-slate-500">
                Peso informado
              </div>
              <div className="text-2xl font-black text-[#007BAF]">
                {formatWeight(
                  form.faturamentoMisto ? pesoPartesDoFormulario : pesoNumber
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="rounded-[28px] border border-slate-200 bg-slate-50/80 p-5">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-4">
              <FormSectionHeader
                number="2"
                title="Lançamento em linha única"
                desc="Campos principais organizados por ordem de preenchimento. Use a rolagem horizontal quando necessário."
              />
              <textarea
                rows={1}
                placeholder="Cole aqui uma linha da planilha separada por TAB: Data | Nº carregamento | O.S | Seq | Romano | Barcaça | Peso | Produto | Cliente | CT-e | Destino | MDF | Terminal | Faturista | Qtde | Origem | Lacres"
                onPaste={(e) => {
                  e.preventDefault();
                  applyPastedRow(e.clipboardData.getData('text'));
                }}
                className="min-h-[42px] w-full lg:w-[520px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-[#007BAF] focus:ring-4 focus:ring-cyan-100"
              />
            </div>

            <div className="overflow-x-auto rounded-[24px] border border-slate-200 bg-white p-4 pb-5 shadow-inner">
              <div className="mb-3 flex items-center justify-between gap-3 text-xs text-slate-500">
                <span className="font-bold">
                  ← role para ver todos os campos →
                </span>
                <span
                  className={`rounded-full px-3 py-1 font-black ${
                    form.faturamentoMisto
                      ? 'bg-violet-50 text-violet-700'
                      : 'bg-cyan-50 text-[#007BAF]'
                  }`}
                >
                  {form.faturamentoMisto
                    ? 'Faturamento misto ativo'
                    : 'Faturamento normal'}
                </span>
              </div>
              <div className="grid min-w-[2920px] grid-cols-[170px_190px_150px_170px_170px_120px_160px_140px_160px_130px_150px_150px_180px_260px_160px_220px_150px_170px_150px_130px_330px_260px] gap-3">
                <Select
                  label="Tipo de faturamento"
                  value={form.faturamentoMisto ? 'MISTO' : 'NORMAL'}
                  onChange={setTipoFaturamento}
                  options={['NORMAL', 'MISTO']}
                />
                <Input
                  label="Peso total da barcaça"
                  value={form.pesoTotalBalsa || ''}
                  onChange={(v) => update('pesoTotalBalsa', v)}
                  placeholder={
                    form.faturamentoMisto ? 'Ex.: 2.500.000' : 'Somente misto'
                  }
                  readOnly={!form.faturamentoMisto}
                />
                <Input
                  label="Data faturada"
                  type="date"
                  value={form.data}
                  onChange={(v) => update('data', v)}
                />
                <Input
                  label="Nº de carregamento"
                  value={form.controle}
                  onChange={(v) => update('controle', v)}
                  placeholder="Ex.: 15006"
                />
                <Input
                  label="Nº O.S hidroviária"
                  value={form.osHidroviaria || ''}
                  onChange={(v) => update('osHidroviaria', v)}
                  placeholder="Ex.: OS-0000"
                />
                <Input
                  label="Seq."
                  value={form.seq}
                  onChange={(v) => {
                    const pos = getPositionFromSeq(
                      v,
                      form.formacaoComboio || inferFormacao(rows.length)
                    );
                    setForm((old) => ({
                      ...old,
                      seq: v,
                      linhaComboio: pos.linha,
                      fileiraComboio: pos.fileira,
                      posicaoNautica: getPosicaoNautica(
                        pos.linha,
                        pos.fileira,
                        old.formacaoComboio
                      ),
                    }));
                  }}
                />
                <Input
                  label="Barcaça"
                  value={form.codigo}
                  onChange={(v) => updateBalsaField('codigo', v)}
                  placeholder="Ex.: TBL 515"
                  listId="balsas-cadastro-list"
                />
                <Input
                  label="Romano"
                  value={form.romano}
                  onChange={() => {}}
                  readOnly
                />
                <Input
                  label="Código interno"
                  value={form.codigoInternoBalsa || ''}
                  onChange={(v) => updateBalsaField('codigoInternoBalsa', v)}
                  placeholder="Ex.: B336"
                  listId="balsas-cadastro-list"
                />
                <Input
                  label="Tipo"
                  value={form.tipoBalsa || ''}
                  onChange={() => {}}
                  readOnly
                />
                {!form.faturamentoMisto ? (
                  <Input
                    label="Peso"
                    value={form.peso}
                    onChange={(v) => update('peso', v)}
                    placeholder="1.777.480"
                  />
                ) : (
                  <div className="rounded-xl border border-violet-200 bg-violet-50 px-3 py-2.5 text-xs font-bold text-violet-700">
                    Peso dividido nas partes abaixo
                  </div>
                )}
                <Select
                  label="Produto"
                  value={form.produto}
                  onChange={(v) => update('produto', v)}
                  options={produtos}
                />
                {!form.faturamentoMisto ? (
                  <Select
                    label="Cliente"
                    value={form.cliente}
                    onChange={(v) => update('cliente', v)}
                    options={clientes}
                  />
                ) : (
                  <div className="rounded-xl border border-violet-200 bg-violet-50 px-3 py-2.5 text-xs font-bold text-violet-700">
                    Clientes separados abaixo
                  </div>
                )}
                {!form.faturamentoMisto ? (
                  <Input
                    label="CT-e"
                    value={form.nfs}
                    onChange={(v) => update('nfs', v)}
                    placeholder="58839-58840..."
                  />
                ) : (
                  <div className="rounded-xl border border-violet-200 bg-violet-50 px-3 py-2.5 text-xs font-bold text-violet-700">
                    CT-e separado abaixo
                  </div>
                )}
                {
                  <Select
                    label="Destino"
                    value={form.destino}
                    onChange={(v) => update('destino', v)}
                    options={destinos}
                  />
                }
                {
                  <Input
                    label="MDF / Manifesto"
                    value={form.mdf}
                    onChange={(v) => update('mdf', v)}
                  />
                }
                <Select
                  label="Terminal"
                  value={form.terminal}
                  onChange={(v) => update('terminal', v)}
                  options={terminais}
                />
                <Select
                  label="Status da balsa"
                  value={form.statusBalsa || 'EM CARREGAMENTO'}
                  onChange={(v) => update('statusBalsa', v)}
                  options={statusBalsaOptions}
                />
                {!form.faturamentoMisto ? (
                  <Input
                    label="Faturista"
                    value={form.faturista}
                    onChange={(v) => update('faturista', v)}
                  />
                ) : (
                  <div className="rounded-xl border border-violet-200 bg-violet-50 px-3 py-2.5 text-xs font-bold text-violet-700">
                    Faturista separado abaixo
                  </div>
                )}
                {!form.faturamentoMisto ? (
                  <Input
                    label="Qtde notas"
                    value={form.qtdNfe}
                    onChange={(v) => update('qtdNfe', v)}
                  />
                ) : (
                  <div className="rounded-xl border border-violet-200 bg-violet-50 px-3 py-2.5 text-xs font-bold text-violet-700">
                    Qtde notas abaixo
                  </div>
                )}
                <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-500">
                  Origem detalhada abaixo
                </div>
                <div className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-500">
                  Lacres detalhados abaixo
                </div>
              </div>
            </div>

            {balsaSuggestions.length > 0 && (
              <div className="mt-4 rounded-2xl border border-cyan-100 bg-cyan-50 p-4">
                <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm font-black text-[#007BAF]">
                      Sugestões de barcaça encontradas
                    </p>
                    <p className="text-xs text-slate-500">
                      Nada é preenchido automaticamente. Clique em uma sugestão
                      para aplicar.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setBalsaSuggestions([])}
                    className="rounded-xl border border-cyan-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                  >
                    Ocultar
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {balsaSuggestions.map((item) => (
                    <button
                      key={`${item.codigo}-${item.codigoInterno}-${item.romano}`}
                      type="button"
                      onClick={() => aplicarSugestaoBalsa(item)}
                      className="rounded-xl border border-cyan-200 bg-white px-3 py-2 text-left text-xs font-bold text-slate-700 shadow-sm hover:border-[#007BAF] hover:bg-white"
                    >
                      <span className="block text-[#007BAF]">
                        {item.codigo}
                      </span>
                      <span className="block font-semibold text-slate-500">
                        Romano: {item.romano || '-'} · Cód. interno:{' '}
                        {item.codigoInterno || '-'} · Tipo: {item.tipo || '-'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {empurradorSuggestions.length > 0 && (
              <div className="mt-4 rounded-2xl border border-indigo-100 bg-indigo-50 p-4">
                <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-sm font-black text-indigo-700">
                      Sugestões de empurrador encontradas
                    </p>
                    <p className="text-xs text-slate-500">
                      Nada é preenchido automaticamente. Clique em uma sugestão
                      para aplicar.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEmpurradorSuggestions([])}
                    className="rounded-xl border border-indigo-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
                  >
                    Ocultar
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {empurradorSuggestions.map((item) => (
                    <button
                      key={`${item.numero}-${item.codigo}-${item.romano}`}
                      type="button"
                      onClick={() => aplicarSugestaoEmpurrador(item)}
                      className="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-left text-xs font-bold text-slate-700 shadow-sm hover:border-indigo-500 hover:bg-white"
                    >
                      <span className="block text-indigo-700">
                        {item.label}
                      </span>
                      <span className="block font-semibold text-slate-500">
                        {item.nome} · Romano: {item.romano || '-'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {form.faturamentoMisto && (
            <div className="mt-5 rounded-[28px] border border-violet-200 bg-violet-50/70 p-5">
              <FormSectionHeader
                number="3"
                title="Partes do faturamento misto"
                desc="Preencha uma parte para cada cliente. A barcaça, posição, destino, MDF/manifesto e lacres continuam únicos para a mesma balsa."
                tone="violet"
              />

              <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                <div className="rounded-2xl border border-violet-100 bg-white p-4">
                  <b>Peso total da barcaça</b>
                  <br />
                  {formatWeight(pesoTotalBalsaNumber)}
                </div>
                <div className="rounded-2xl border border-violet-100 bg-white p-4">
                  <b>Soma das partes</b>
                  <br />
                  {formatWeight(pesoPartesDoFormulario)}
                </div>
                <div
                  className={`rounded-2xl border p-4 ${
                    diferencaMisto === 0
                      ? 'border-emerald-100 bg-emerald-50 text-emerald-700'
                      : 'border-amber-100 bg-amber-50 text-amber-700'
                  }`}
                >
                  <b>Diferença</b>
                  <br />
                  {pesoTotalBalsaNumber
                    ? formatWeight(diferencaMisto)
                    : 'Informe o peso total'}
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {partesMisto.map((parte, index) => (
                  <div
                    key={`parte-misto-${index}`}
                    className="rounded-[24px] border border-violet-100 bg-white p-5 shadow-sm"
                  >
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-black uppercase tracking-wide text-violet-600">
                          Parte {index + 1}
                        </p>
                        <h4 className="text-lg font-black text-slate-900">
                          Cliente {index + 1}
                        </h4>
                      </div>
                      <ClienteBadge cliente={parte.cliente} compact />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Select
                        label="Cliente"
                        value={parte.cliente}
                        onChange={(v) => updateParteMisto(index, 'cliente', v)}
                        options={clientes}
                      />
                      <Input
                        label="Peso da parte"
                        value={parte.peso}
                        onChange={(v) => updateParteMisto(index, 'peso', v)}
                        placeholder="Ex.: 1.000.000"
                      />
                      <Input
                        label="CT-e da parte"
                        value={parte.nfs}
                        onChange={(v) => updateParteMisto(index, 'nfs', v)}
                        placeholder="CT-es desse cliente"
                      />
                      <Input
                        label="Qtde notas"
                        value={parte.qtdNfe}
                        onChange={(v) => updateParteMisto(index, 'qtdNfe', v)}
                        placeholder="Ex.: 20"
                      />
                      <Input
                        label="Faturista"
                        value={parte.faturista}
                        onChange={(v) =>
                          updateParteMisto(index, 'faturista', v)
                        }
                        placeholder="Nome"
                      />
                    </div>

                    <label className="mt-4 block">
                      <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Origem da parte
                      </span>
                      <textarea
                        value={parte.origem || ''}
                        onChange={(e) =>
                          updateParteMisto(index, 'origem', e.target.value)
                        }
                        rows={3}
                        placeholder="Municípios / UF dessa parte"
                        className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#007BAF] focus:ring-4 focus:ring-cyan-100"
                      />
                      <OrigemSuggestions
                        value={parte.origem || ''}
                        onChange={(v) => updateParteMisto(index, 'origem', v)}
                      />
                    </label>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-violet-100 bg-white p-4 text-sm text-slate-600">
                <b>Dados únicos da barcaça:</b> destino{' '}
                <b>{form.destino || '-'}</b>, MDF/manifesto{' '}
                <b>{form.mdf || '-'}</b> e lacres <b>{form.lacres || '-'}</b>.
                Esses campos não precisam ser repetidos nas duas partes.
              </div>
            </div>
          )}

          <div className="mt-5">
            <FormSectionHeader
              number="4"
              title="Posição e conferência do comboio"
              desc="Escolha a posição da barcaça e acompanhe o resumo do comboio ao lado."
            />
          </div>
          <div className="mt-3 grid grid-cols-1 2xl:grid-cols-[minmax(0,1.8fr)_420px] gap-6 items-start">
            <ComboioPositionSelector
              formacao={form.formacaoComboio || inferFormacao(rows.length)}
              seq={form.seq}
              linha={form.linhaComboio}
              fileira={form.fileiraComboio}
              onChange={updatePosition}
              rows={rows}
              editingId={form.id || null}
            />
            <ComboioStatusResumo
              rows={rows}
              form={form}
              metrics={metrics}
              arabico={arabico}
              update={update}
            />
          </div>

          <div className="mt-4 grid grid-cols-1 xl:grid-cols-2 gap-4">
            {!form.faturamentoMisto ? (
              <label className="block">
                <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Origem detalhada
                </span>
                <textarea
                  value={form.origem || ''}
                  onChange={(e) => update('origem', e.target.value)}
                  rows={4}
                  placeholder="Municípios / UF"
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#007BAF] focus:ring-4 focus:ring-cyan-100"
                />
                <OrigemSuggestions
                  value={form.origem || ''}
                  onChange={(v) => update('origem', v)}
                />
              </label>
            ) : (
              <div className="rounded-2xl border border-violet-100 bg-violet-50 p-4 text-sm text-violet-700">
                <b>Origem no faturamento misto:</b>
                <br />A origem fica separada em cada parte/cliente. O destino,
                MDF/manifesto e os lacres ficam únicos para a barcaça.
              </div>
            )}
            <div>
              <Input
                label="Lacres da barcaça"
                value={form.lacres}
                onChange={(v) => update('lacres', v)}
                placeholder="Ex.: 1-6 ou 1-2-10-20-30-40"
              />
              <div className="mt-3 grid grid-cols-2 md:grid-cols-3 gap-3">
                {Array.from({ length: 6 }).map((_, index) => {
                  const lacres = splitLacres(form.lacres);
                  return (
                    <Input
                      key={index}
                      label={`Lacre ${index + 1}`}
                      value={lacres[index] || ''}
                      onChange={(v) => {
                        const next = splitLacres(form.lacres);
                        next[index] = v;
                        update('lacres', next.filter(Boolean).join('-'));
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-600">
            <b>Validação automática:</b> para salvar como faturada, o sistema
            exige CT-e, peso, origem, lacres, barcaça, cliente, produto,
            terminal, destino e faturista. O destino, MDF/manifesto e os lacres
            ficam únicos para a barcaça no faturamento misto. Para salvar em
            carregamento, a barcaça ou código interno também é obrigatório. Nos
            lacres, se preencher 1-6 o sistema considera 1, 2, 3, 4, 5 e 6. Para
            lacres avulsos, preencha todos separados por hífen, exemplo:
            1-2-10-20-30-40.
          </div>

          {saveFeedback && (
            <div
              className={`mt-4 rounded-2xl border p-4 text-sm font-bold ${
                saveFeedback.includes('sucesso')
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-red-200 bg-red-50 text-red-700'
              }`}
            >
              {saveFeedback}
            </div>
          )}

          <div className="mt-6 rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
              <div>
                <h4 className="text-sm font-black uppercase tracking-wide text-slate-800">
                  Salvar lançamento
                </h4>
                <p className="text-xs text-slate-500">
                  Escolha se a barcaça ainda está em carregamento ou se já está
                  faturada/conferida.
                </p>
              </div>
              <StatusPill status={form.statusBalsa || 'EM CARREGAMENTO'} />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => save('EM CARREGAMENTO')}
                title="Salvar em carregamento: use quando a barcaça ainda está em operação ou sem todos os dados finais. Para salvar, é necessário informar a balsa/código e os dados básicos da operação."
                className="rounded-xl bg-amber-600 px-6 py-3 text-sm font-bold text-white flex items-center gap-2 shadow-lg shadow-amber-900/10"
              >
                <Save size={16} />
                Salvar em carregamento
              </button>
              <button
                type="button"
                onClick={() => save('FATURADA')}
                title="Salvar faturada: use quando a barcaça já está com os dados finais conferidos. Exige CT-e, peso, origem, lacres, balsa, cliente, produto, terminal, destino e faturista. MDF é opcional."
                className={`rounded-xl ${
                  isEditing ? 'bg-emerald-700' : 'bg-[#007BAF]'
                } px-6 py-3 text-sm font-bold text-white flex items-center gap-2 shadow-lg shadow-cyan-900/10`}
              >
                <Save size={16} />
                {isEditing ? 'Salvar alteração/faturada' : 'Salvar faturada'}
              </button>
              {isEditing && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="rounded-xl border px-6 py-3 text-sm font-bold hover:bg-slate-50"
                >
                  Cancelar edição
                </button>
              )}
              <div className="text-sm text-slate-500">
                O sistema registra status, usuário, data e campos alterados na
                auditoria.
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function DataTable({ rows, onEdit, onDelete }) {
  const [pendingDelete, setPendingDelete] = useState(null);

  function askDelete(row) {
    setPendingDelete(row);
  }

  function confirmDelete() {
    if (!pendingDelete || !onDelete) return;
    onDelete(pendingDelete);
    setPendingDelete(null);
  }

  return (
    <>
      {pendingDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h3 className="text-xl font-black text-slate-900">
              Confirmar exclusão
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Deseja excluir a balsa{' '}
              <b>
                {pendingDelete.romano ||
                  pendingDelete.codigo ||
                  pendingDelete.balsa ||
                  'sem identificação'}
              </b>{' '}
              do comboio <b>{pendingDelete.comboio}</b>?
            </p>
            <div className="mt-4 rounded-2xl bg-slate-50 p-3 text-sm">
              <b>Seq.:</b> {pendingDelete.seq || '-'}
              <br />
              <b>Cliente:</b> {pendingDelete.cliente || '-'}
              <br />
              <b>Nº carregamento:</b> {pendingDelete.controle || '-'}
            </div>
            <p className="mt-3 text-xs text-red-600">
              Essa ação removerá o lançamento do banco.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setPendingDelete(null)}
                className="rounded-xl border px-4 py-2 text-sm font-bold hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                onClick={confirmDelete}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700"
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="overflow-auto rounded-2xl border border-slate-200">
        <table className="min-w-full text-sm">
          <thead className="bg-[#007BAF] text-white sticky top-0">
            <tr>
              {[
                'AÇÕES',
                'COMBOIO',
                'DATA',
                'Nº CARREGAMENTO',
                'Nº O.S HIDROVIÁRIA',
                'SEQ.',
                'ROMANO',
                'CÓDIGO',
                'PESO',
                'PRODUTO',
                'CLIENTE',
                'CT-e',
                'DESTINO',
                'MDF',
                'TERMINAL',
                'FATURISTA',
                'QTDE',
                'STATUS',
              ].map((h) => (
                <th
                  key={h}
                  className="px-3 py-3 text-left font-bold whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {rows.map((r) => (
              <tr key={`${r.id}-${r.seq}`} className="hover:bg-cyan-50/50">
                <td className="px-3 py-3 whitespace-nowrap">
                  <div className="flex gap-2">
                    {onEdit && (
                      <button
                        onClick={() => onEdit(r)}
                        className="rounded-lg border px-2 py-1 text-xs font-bold hover:bg-white"
                        title="Editar"
                      >
                        <Edit size={14} />
                      </button>
                    )}
                    {onDelete && (
                      <button
                        type="button"
                        onClick={() => askDelete(r)}
                        className="rounded-lg border border-red-200 px-2 py-1 text-xs font-bold text-red-600 hover:bg-red-50"
                        title="Excluir"
                      >
                        <Trash size={14} />
                      </button>
                    )}
                  </div>
                </td>
                <td className="px-3 py-3 font-black text-[#007BAF]">
                  {r.comboio}
                </td>
                <td className="px-3 py-3 whitespace-nowrap">
                  {dateBR(r.data)}
                </td>
                <td className="px-3 py-3">{r.controle}</td>
                <td className="px-3 py-3">{r.osHidroviaria || '-'}</td>
                <td className="px-3 py-3">{r.seq}</td>
                <td className="px-3 py-3 font-bold">{r.romano}</td>
                <td className="px-3 py-3">{r.codigo}</td>
                <td className="px-3 py-3 font-semibold text-right">
                  {formatWeight(r.peso)}
                </td>
                <td className="px-3 py-3">{r.produto}</td>
                <td className="px-3 py-3">
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-bold">
                    {r.cliente}
                  </span>
                </td>
                <td className="px-3 py-3 max-w-[220px] truncate" title={r.nfs}>
                  {r.nfs}
                </td>
                <td className="px-3 py-3">{r.destino}</td>
                <td className="px-3 py-3 max-w-[180px] truncate" title={r.mdf}>
                  {r.mdf}
                </td>
                <td className="px-3 py-3 font-bold">{r.terminal}</td>
                <td className="px-3 py-3">{r.faturista}</td>
                <td className="px-3 py-3 text-center">{r.qtdNfe}</td>
                <td className="px-3 py-3">
                  <span
                    className={`rounded-full px-2 py-1 text-xs font-bold ${
                      r.status === 'ALTERADO'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function BancoDados({
  rows,
  search,
  setSearch,
  onEdit,
  onDelete,
  comboios,
  currentComboio,
  setCurrentComboio,
}) {
  const [scope, setScope] = useState('TODOS');
  const scopedRows =
    scope === 'TODOS'
      ? rows
      : rows.filter((r) => String(r.comboio) === String(scope));
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">Banco de Dados / Edição</h2>
            <p className="text-sm text-slate-500">
              Aqui você consulta, altera ou exclui dados de faturamento e
              barcaça.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-3 w-full xl:w-auto">
            <select
              value={scope}
              onChange={(e) => setScope(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#007BAF] focus:ring-4 focus:ring-cyan-100"
            >
              <option value="TODOS">Todos os comboios</option>
              {comboios.map((c) => (
                <option key={c.comboio} value={c.comboio}>
                  Comboio {c.comboio} · {c.status}
                </option>
              ))}
            </select>
            <div className="relative w-full md:w-96">
              <Search
                size={18}
                className="absolute left-3 top-3 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar por comboio, cliente, balsa, NF, terminal..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#007BAF] focus:ring-4 focus:ring-cyan-100"
              />
            </div>
          </div>
        </div>
      </Card>
      <DataTable rows={scopedRows} onEdit={onEdit} onDelete={onDelete} />
    </div>
  );
}

function Painel({ rows, metrics, currentComboio }) {
  const max = Math.max(...metrics.byClient.map((x) => x.total), 1);
  const byTerminal = terminais.map((terminal) => ({
    terminal,
    total: rows
      .filter((r) => r.terminal === terminal)
      .reduce((acc, r) => acc + Number(r.peso || 0), 0),
    qtd: rows.filter((r) => r.terminal === terminal).length,
  }));
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-xl font-bold">
          Painel do Comboio {currentComboio}
        </h2>
        <p className="text-sm text-slate-500">
          Os indicadores mudam conforme o comboio selecionado no topo do
          sistema.
        </p>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Kpi
          title="Total carregado"
          value={formatWeight(metrics.total)}
          desc="Peso total"
          icon={Layers}
        />
        <Kpi
          title="Balsas"
          value={metrics.balsas}
          desc="Registros"
          icon={Ship}
        />
        <Kpi
          title="Qtde NF-e"
          value={metrics.nfe}
          desc="Quantidade de notas"
          icon={FileText}
        />
        <Kpi
          title="Pendências"
          value={
            rows.filter(
              (r) =>
                r.statusBalsa !== 'FATURADA' ||
                !r.peso ||
                !r.nfs ||
                !r.lacres ||
                !r.origem
            ).length
          }
          desc="Documentos/status"
          icon={ShieldCheck}
        />
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-xl font-bold">Volume por cliente</h3>
          <div className="mt-5 space-y-4">
            {metrics.byClient.map((item) => (
              <div key={item.cliente}>
                <div className="flex justify-between text-sm mb-1">
                  <b>{item.cliente}</b>
                  <span>{formatWeight(item.total)}</span>
                </div>
                <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#009EE2]"
                    style={{ width: `${(item.total / max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="text-xl font-bold">Volume por terminal</h3>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {byTerminal.map((item) => (
              <div key={item.terminal} className="rounded-2xl bg-slate-50 p-4">
                <div className="text-sm text-slate-500">Terminal</div>
                <div className="text-2xl font-black text-[#007BAF]">
                  {item.terminal}
                </div>
                <div className="mt-2 text-sm">
                  {item.qtd} balsas · {formatWeight(item.total)}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <Card className="p-6">
        <h3 className="text-xl font-bold mb-4">
          Últimos faturamentos do comboio
        </h3>
        <DataTable rows={rows.slice(0, 6)} />
      </Card>
    </div>
  );
}

function Saldo({ rows, currentComboio }) {
  const saldoRows = rows.map((r, idx) => {
    const saldo = Math.round(
      Number(r.peso || 0) * (idx % 3 === 0 ? 0.92 : idx % 3 === 1 ? 1.03 : 1)
    );
    const dif = Number(r.peso || 0) - saldo;
    return { ...r, saldo, dif };
  });
  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold">
        Faturamento x Saldo do Cliente · Comboio {currentComboio}
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Modelo web da aba que compara peso carregado com saldo disponível.
      </p>
      <div className="mt-5 overflow-auto rounded-2xl border border-slate-200">
        <table className="min-w-full text-sm">
          <thead className="bg-[#007BAF] text-white">
            <tr>
              {[
                'SEQ.',
                'BALSA',
                'PESO',
                'CLIENTE',
                'SALDO',
                'STATUS',
                'PARCIAL?',
                'TERMINAL',
              ].map((h) => (
                <th className="px-3 py-3 text-left" key={h}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {saldoRows.map((r) => (
              <tr key={r.id}>
                <td className="px-3 py-3">{r.seq}</td>
                <td className="px-3 py-3 font-bold">{r.romano}</td>
                <td className="px-3 py-3 text-right">{formatWeight(r.peso)}</td>
                <td className="px-3 py-3">{r.cliente}</td>
                <td className="px-3 py-3 text-right">
                  {formatWeight(r.saldo)}
                </td>
                <td className="px-3 py-3">
                  <span
                    className={`rounded-full px-2 py-1 text-xs font-bold ${
                      r.dif > 0
                        ? 'bg-amber-50 text-amber-700'
                        : r.dif < 0
                        ? 'bg-blue-50 text-blue-700'
                        : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {r.dif > 0
                      ? `Falta ${formatWeight(r.dif)}`
                      : r.dif < 0
                      ? `Sobra ${formatWeight(Math.abs(r.dif))}`
                      : 'Saldo OK'}
                  </span>
                </td>
                <td className="px-3 py-3">{r.dif !== 0 ? 'SIM' : 'NÃO'}</td>
                <td className="px-3 py-3">{r.terminal}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function getDocumentPendencia(row) {
  const pendencias = [];
  if (!row.peso || Number(row.peso) <= 0) pendencias.push('Sem peso');
  if (!row.nfs) pendencias.push('Sem CT-e');
  if (!row.lacres) pendencias.push('Sem lacres');
  if (!row.origem) pendencias.push('Sem origem');
  if (row.statusBalsa !== 'FATURADA')
    pendencias.push(row.statusBalsa || 'Status pendente');
  return pendencias;
}

function splitCodesList(value) {
  return String(value || '')
    .split(';')
    .join('-')
    .split(',')
    .join('-')
    .split('.')
    .join('-')
    .split(String.fromCharCode(9))
    .join('-')
    .split(String.fromCharCode(10))
    .join('-')
    .split(String.fromCharCode(13))
    .join('-')
    .split(' ')
    .join('-')
    .split('-')
    .map((x) => x.trim())
    .filter(Boolean);
}

function getDuplicateIssues(rows, currentRow = {}) {
  const issues = [];
  const currentId = currentRow.id;
  const sameComboioRows = rows.filter(
    (row) =>
      String(row.comboio || '') === String(currentRow.comboio || '') &&
      String(row.id || '') !== String(currentId || '')
  );
  const currentBalsa = String(currentRow.romano || currentRow.codigo || '')
    .trim()
    .toUpperCase();
  const currentSeq = String(currentRow.seq || '').trim();
  const currentControle = String(currentRow.controle || '').trim();
  const currentMdf = String(currentRow.mdf || '').trim();
  const currentCtes = splitCodesList(currentRow.nfs);
  const currentLacres = splitLacres(currentRow.lacres);
  const currentPhysicalKey =
    currentRow.grupoBalsaId || getPhysicalBalsaKey(currentRow);

  sameComboioRows.forEach((row) => {
    const rowPhysicalKey = row.grupoBalsaId || getPhysicalBalsaKey(row);
    const samePhysicalBalsa = rowPhysicalKey === currentPhysicalKey;
    const mixedSameBalsa =
      samePhysicalBalsa &&
      (currentRow.faturamentoMisto || row.faturamentoMisto);
    const rowBalsa = String(row.romano || row.codigo || '')
      .trim()
      .toUpperCase();

    if (!mixedSameBalsa) {
      if (currentSeq && String(row.seq || '') === currentSeq)
        issues.push(
          `Sequência ${currentSeq} já ocupada por ${row.romano || row.codigo}`
        );
      if (currentBalsa && rowBalsa && rowBalsa === currentBalsa)
        issues.push(`Balsa ${currentBalsa} já lançada no comboio`);
      if (currentControle && String(row.controle || '') === currentControle)
        issues.push(`Nº de carregamento ${currentControle} já lançado`);
    }

    if (currentMdf && String(row.mdf || '') === currentMdf && !mixedSameBalsa)
      issues.push(`MDF ${currentMdf} já lançado`);
    const rowCtes = splitCodesList(row.nfs);
    const cteDup = currentCtes.find((cte) => rowCtes.includes(cte));
    if (cteDup)
      issues.push(`CT-e ${cteDup} já lançado em ${row.romano || row.codigo}`);
    const rowLacres = splitLacres(row.lacres);
    const lacreDup = currentLacres.find((lacre) => rowLacres.includes(lacre));
    if (lacreDup && !mixedSameBalsa)
      issues.push(
        `Lacre ${lacreDup} já lançado em ${row.romano || row.codigo}`
      );
  });

  return Array.from(new Set(issues));
}

function ConsultaComboio({
  rows,
  comboios,
  currentComboio,
  setCurrentComboio,
  setActive,
  onEdit,
  onDelete,
}) {
  const [selected, setSelected] = useState(currentComboio);
  const [query, setQuery] = useState('');
  const [filtroCliente, setFiltroCliente] = useState('TODOS');
  const [filtroStatus, setFiltroStatus] = useState('TODOS');
  const [filtroTerminal, setFiltroTerminal] = useState('TODOS');
  const selectedRows = rows
    .filter((r) => String(r.comboio) === String(selected))
    .sort((a, b) => Number(a.seq || 0) - Number(b.seq || 0));
  const selectedInfo = comboios.find(
    (c) => String(c.comboio) === String(selected)
  );
  const filteredComboios = comboios.filter((c) =>
    `${c.comboio} ${c.empurrador} ${c.clientes.join(' ')} ${c.terminais.join(
      ' '
    )} ${c.status}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );
  const formacao = Number(
    selectedInfo?.formacao || inferFormacao(selectedRows.length || 25)
  );
  const faltam = formacao - selectedRows.length;

  const statusResumo = statusBalsaOptions
    .map((status) => ({
      status,
      qtd: selectedRows.filter(
        (row) => (row.statusBalsa || 'FATURADA') === status
      ).length,
    }))
    .filter((item) => item.qtd > 0);

  const clientesResumo = groupRowsByCliente(selectedRows).filter(
    (item) => item.balsas > 0
  );
  const docResumo = {
    cte: selectedRows.filter((row) => row.nfs).length,
    mdf: selectedRows.filter((row) => row.mdf).length,
    lacres: selectedRows.filter((row) => row.lacres).length,
    origem: selectedRows.filter((row) => row.origem).length,
  };

  const clientesDisponiveis = Array.from(
    new Set(selectedRows.map((r) => r.cliente).filter(Boolean))
  );
  const statusDisponiveis = Array.from(
    new Set(
      selectedRows.map((r) => r.statusBalsa || 'FATURADA').filter(Boolean)
    )
  );
  const terminaisDisponiveis = Array.from(
    new Set(selectedRows.map((r) => r.terminal).filter(Boolean))
  );
  const tabelaRows = selectedRows.filter((row) => {
    const okCliente =
      filtroCliente === 'TODOS' || row.cliente === filtroCliente;
    const okStatus =
      filtroStatus === 'TODOS' ||
      (row.statusBalsa || 'FATURADA') === filtroStatus;
    const okTerminal =
      filtroTerminal === 'TODOS' || row.terminal === filtroTerminal;
    return okCliente && okStatus && okTerminal;
  });

  function choose(comboio) {
    setSelected(comboio);
    setCurrentComboio(comboio);
    setFiltroCliente('TODOS');
    setFiltroStatus('TODOS');
    setFiltroTerminal('TODOS');
  }

  function goTo(tab) {
    setCurrentComboio(selected);
    setActive(tab);
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">
              Consulta de Comboio Atual e Antigo
            </h2>
            <p className="text-sm text-slate-500">
              Visão histórica com resumo por status, cliente, documentos e
              pendências.
            </p>
          </div>
          <div className="relative w-full xl:w-96">
            <Search
              size={18}
              className="absolute left-3 top-3 text-slate-400"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar comboio, cliente, terminal, empurrador..."
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#007BAF] focus:ring-4 focus:ring-cyan-100"
            />
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        <Card className="p-5 xl:col-span-1">
          <h3 className="font-black">Histórico de comboios</h3>
          <div className="mt-4 space-y-3 max-h-[760px] overflow-auto pr-1">
            {filteredComboios.map((c) => (
              <button
                key={c.comboio}
                onClick={() => choose(c.comboio)}
                className={`w-full rounded-2xl border p-4 text-left transition ${
                  String(selected) === String(c.comboio)
                    ? 'border-[#007BAF] bg-cyan-50'
                    : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-lg font-black text-[#007BAF]">
                    Comboio {c.comboio}
                  </div>
                  <span className="rounded-full bg-white px-2 py-1 text-xs font-bold">
                    {c.status}
                  </span>
                </div>
                <div className="mt-2 text-xs text-slate-500">
                  {c.balsas} balsas · {formatWeight(c.peso)} ·{' '}
                  {dateBR(c.ultimaData)}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {c.clientes.join(', ') || 'Sem cliente'}
                </div>
              </button>
            ))}
          </div>
        </Card>

        <div className="xl:col-span-3 space-y-6">
          <Card className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Consulta selecionada</p>
                <h2 className="text-3xl font-black text-[#007BAF]">
                  Comboio {selected}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Empurrador: <b>{selectedInfo?.empurrador || '-'}</b> ·
                  Formação: <b>{selectedInfo?.formacao || '-'} barcaças</b> ·
                  Vistoria: <b>{selectedInfo?.vistoria || '-'}</b> · Saída MIR:{' '}
                  <b>{datetimeBR(selectedInfo?.saidaMir)}</b>
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-bold">
                {selectedInfo?.status || '-'}
              </span>
            </div>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-5 gap-4">
              <Kpi
                title="Formação"
                value={`${selectedInfo?.formacao || '-'}`}
                desc="Barcaças previstas"
                icon={Ship}
              />
              <Kpi
                title="Balsas lançadas"
                value={selectedInfo?.balsas || 0}
                desc={
                  faltam > 0
                    ? `Faltam ${faltam}`
                    : faltam < 0
                    ? `${Math.abs(faltam)} acima`
                    : 'Formação completa'
                }
                icon={Ship}
              />
              <Kpi
                title="Peso"
                value={formatWeight(selectedInfo?.peso || 0)}
                desc="Total"
                icon={Layers}
              />
              <Kpi
                title="Qtde NF-e"
                value={selectedInfo?.nfe || 0}
                desc="Quantidade de notas"
                icon={FileText}
              />
              <Kpi
                title="Terminais"
                value={selectedInfo?.terminais?.join(' / ') || '-'}
                desc="Origem operacional"
                icon={Database}
              />
            </div>
            <div
              className={`mt-5 rounded-2xl p-4 text-sm font-bold ${
                faltam === 0
                  ? 'bg-emerald-50 text-emerald-700'
                  : faltam > 0
                  ? 'bg-amber-50 text-amber-700'
                  : 'bg-red-50 text-red-700'
              }`}
            >
              {faltam === 0
                ? 'Formação x lançado: completo.'
                : faltam > 0
                ? `Formação x lançado: faltam ${faltam} posição(ões).`
                : `Atenção: existem ${Math.abs(
                    faltam
                  )} lançamento(s) acima da formação prevista.`}
            </div>
          </Card>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-lg font-black">Resumo por status</h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {statusResumo.length === 0 && (
                  <p className="text-sm text-slate-500">
                    Nenhum status localizado.
                  </p>
                )}
                {statusResumo.map((item) => (
                  <div
                    key={item.status}
                    className={`rounded-2xl border p-3 ${getStatusVisual(
                      item.status
                    )}`}
                  >
                    <p className="text-[11px] font-bold">{item.status}</p>
                    <p className="text-2xl font-black">{item.qtd}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-black">Resumo por cliente</h3>
              <div className="mt-4 space-y-3">
                {clientesResumo.map((item) => (
                  <div
                    key={item.cliente}
                    className="rounded-2xl bg-slate-50 p-3 border"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <ClienteBadge cliente={item.cliente} />
                      <b>{item.balsas} balsa(s)</b>
                    </div>
                    <div className="mt-2 text-sm text-slate-500">
                      Peso: <b>{formatWeight(item.peso)}</b> · Qtde NF-e:{' '}
                      <b>{item.nfe}</b>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Card className="p-6">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-black">Documentos preenchidos</h3>
                <p className="text-sm text-slate-500">
                  Conferência rápida de campos essenciais para fechamento.
                </p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm w-full xl:w-auto">
                <div className="rounded-2xl bg-slate-50 p-3">
                  <b>CT-e</b>
                  <br />
                  {docResumo.cte}/{selectedRows.length}
                </div>
                <div className="rounded-2xl bg-slate-50 p-3">
                  <b>MDF</b>
                  <br />
                  {docResumo.mdf}/{selectedRows.length}
                </div>
                <div className="rounded-2xl bg-slate-50 p-3">
                  <b>Lacres</b>
                  <br />
                  {docResumo.lacres}/{selectedRows.length}
                </div>
                <div className="rounded-2xl bg-slate-50 p-3">
                  <b>Origem</b>
                  <br />
                  {docResumo.origem}/{selectedRows.length}
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-4">
              <div>
                <h3 className="text-xl font-bold">
                  Balsas do comboio {selected}
                </h3>
                <p className="text-sm text-slate-500">
                  Tabela ordenada por sequência, com filtro e coluna de
                  pendência.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => goTo('mapa')}
                  className="rounded-xl bg-[#007BAF] px-4 py-2 text-sm font-bold text-white"
                >
                  Abrir no mapa
                </button>
                <button
                  onClick={() => goTo('pacote')}
                  className="rounded-xl border px-4 py-2 text-sm font-bold hover:bg-slate-50"
                >
                  Pacote
                </button>
                <button
                  onClick={() => goTo('capas')}
                  className="rounded-xl border px-4 py-2 text-sm font-bold hover:bg-slate-50"
                >
                  Capas
                </button>
                <button
                  onClick={() => goTo('lacres')}
                  className="rounded-xl border px-4 py-2 text-sm font-bold hover:bg-slate-50"
                >
                  Lacres
                </button>
              </div>
            </div>
            <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-3">
              <select
                value={filtroCliente}
                onChange={(e) => setFiltroCliente(e.target.value)}
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#007BAF] focus:ring-4 focus:ring-cyan-100"
              >
                <option value="TODOS">Todos os clientes</option>
                {clientesDisponiveis.map((cliente) => (
                  <option key={cliente} value={cliente}>
                    {cliente}
                  </option>
                ))}
              </select>
              <select
                value={filtroStatus}
                onChange={(e) => setFiltroStatus(e.target.value)}
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#007BAF] focus:ring-4 focus:ring-cyan-100"
              >
                <option value="TODOS">Todos os status</option>
                {statusDisponiveis.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              <select
                value={filtroTerminal}
                onChange={(e) => setFiltroTerminal(e.target.value)}
                className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#007BAF] focus:ring-4 focus:ring-cyan-100"
              >
                <option value="TODOS">Todos os terminais</option>
                {terminaisDisponiveis.map((terminal) => (
                  <option key={terminal} value={terminal}>
                    {terminal}
                  </option>
                ))}
              </select>
            </div>
            <ConsultaComboioTable
              rows={tabelaRows}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          </Card>
        </div>
      </div>
    </div>
  );
}

function ConsultaComboioTable({ rows, onEdit, onDelete }) {
  const [pendingDelete, setPendingDelete] = useState(null);
  function confirmDelete() {
    if (!pendingDelete || !onDelete) return;
    onDelete(pendingDelete);
    setPendingDelete(null);
  }

  return (
    <>
      {pendingDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h3 className="text-xl font-black text-slate-900">
              Confirmar exclusão
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              Deseja excluir a balsa{' '}
              <b>
                {pendingDelete.romano ||
                  pendingDelete.codigo ||
                  'sem identificação'}
              </b>{' '}
              do comboio <b>{pendingDelete.comboio}</b>?
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setPendingDelete(null)}
                className="rounded-xl border px-4 py-2 text-sm font-bold hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                onClick={confirmDelete}
                className="rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700"
              >
                Excluir
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="overflow-auto rounded-2xl border border-slate-200">
        <table className="min-w-full text-sm">
          <thead className="bg-[#007BAF] text-white sticky top-0">
            <tr>
              {[
                'AÇÕES',
                'SEQ.',
                'BALSA',
                'CLIENTE',
                'STATUS',
                'PESO',
                'CT-e',
                'MDF',
                'TERMINAL',
                'PENDÊNCIA',
              ].map((h) => (
                <th
                  key={h}
                  className="px-3 py-3 text-left font-bold whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {rows.map((r) => {
              const pendencias = getDocumentPendencia(r);
              return (
                <tr key={`${r.id}-${r.seq}`} className="hover:bg-cyan-50/50">
                  <td className="px-3 py-3 whitespace-nowrap">
                    <div className="flex gap-2">
                      {onEdit && (
                        <button
                          onClick={() => onEdit(r)}
                          className="rounded-lg border px-2 py-1 text-xs font-bold hover:bg-white"
                          title="Editar"
                        >
                          <Edit size={14} />
                        </button>
                      )}
                      {onDelete && (
                        <button
                          type="button"
                          onClick={() => setPendingDelete(r)}
                          className="rounded-lg border border-red-200 px-2 py-1 text-xs font-bold text-red-600 hover:bg-red-50"
                          title="Excluir"
                        >
                          <Trash size={14} />
                        </button>
                      )}
                    </div>
                  </td>
                  <td className="px-3 py-3 font-black text-[#007BAF]">
                    {r.seq}
                  </td>
                  <td className="px-3 py-3 font-bold">
                    {r.romano || r.codigo}
                  </td>
                  <td className="px-3 py-3">
                    <ClienteBadge cliente={r.cliente} compact />
                  </td>
                  <td className="px-3 py-3">
                    <StatusPill status={r.statusBalsa || 'FATURADA'} />
                  </td>
                  <td className="px-3 py-3 text-right font-semibold">
                    {formatWeight(r.peso)}
                  </td>
                  <td
                    className="px-3 py-3 max-w-[180px] truncate"
                    title={r.nfs}
                  >
                    {r.nfs || '-'}
                  </td>
                  <td
                    className="px-3 py-3 max-w-[160px] truncate"
                    title={r.mdf}
                  >
                    {r.mdf || '-'}
                  </td>
                  <td className="px-3 py-3 font-bold">{r.terminal || '-'}</td>
                  <td className="px-3 py-3">
                    {pendencias.length === 0 ? (
                      <span className="rounded-full bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700">
                        ✅ OK
                      </span>
                    ) : (
                      <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">
                        ⚠️ {pendencias.join(' / ')}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

function getClienteVisual(cliente) {
  const c = String(cliente || '').toUpperCase();
  if (c.includes('ADM')) {
    const isMista = isClienteMistoLabel(cliente);
    return {
      key: 'ADM',
      label: isMista ? 'ADM MISTA' : 'ADM',
      short: isMista ? 'ADM MISTA' : 'ADM',
      bg: 'bg-lime-50',
      border: 'border-lime-400',
      text: 'text-lime-800',
      chip: 'bg-lime-100 text-lime-800 border-lime-300',
      accent: 'bg-lime-500',
      ring: 'shadow-[0_0_18px_rgba(132,204,22,0.45)]',
      gradient: 'from-lime-50 to-green-50',
    };
  }
  if (c.includes('BUNGE')) {
    const isMista = isClienteMistoLabel(cliente);
    return {
      key: 'BUNGE',
      label: isMista ? 'BUNGE MISTA' : 'BUNGE',
      short: isMista ? 'BUNGE MISTA' : 'BUNGE',
      bg: 'bg-blue-50',
      border: 'border-blue-400',
      text: 'text-blue-800',
      chip: 'bg-blue-100 text-blue-800 border-blue-300',
      accent: 'bg-blue-600',
      ring: 'shadow-[0_0_18px_rgba(37,99,235,0.35)]',
      gradient: 'from-blue-50 to-sky-50',
    };
  }
  return {
    key: 'OUTRO',
    label: cliente || 'CLIENTE',
    short: cliente || 'CLIENTE',
    bg: 'bg-slate-50',
    border: 'border-slate-300',
    text: 'text-slate-700',
    chip: 'bg-slate-100 text-slate-700 border-slate-300',
    accent: 'bg-slate-500',
    ring: '',
    gradient: 'from-slate-50 to-white',
  };
}

function ClienteBadge({ cliente, compact = false }) {
  const visual = getClienteVisual(cliente);
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-black ${visual.chip}`}
    >
      <span className={`h-2 w-2 rounded-full ${visual.accent}`} />
      {compact ? visual.short : visual.label}
    </span>
  );
}

function getBalsaAlertInfo(row) {
  if (!row) return { icon: '', label: 'Posição vazia', severity: 'empty' };
  const missing = [];
  if (!row.peso || Number(row.peso) <= 0) missing.push('peso');
  if (!row.nfs) missing.push('CT-e');
  if (!row.lacres) missing.push('lacres');
  if (!row.origem) missing.push('origem');
  if (!row.cliente) missing.push('cliente');
  if (!row.produto) missing.push('produto');
  if (!row.terminal) missing.push('terminal');

  if (row.statusBalsa === 'FATURADA' && missing.length === 0) {
    return { icon: '✅', label: 'Faturada completa', severity: 'ok' };
  }
  if (row.statusBalsa === 'FATURADA' && missing.length > 0) {
    return {
      icon: '⚠️',
      label: `Faturada com pendência: ${missing.join(', ')}`,
      severity: 'warning',
    };
  }
  if (missing.length > 0 && row.statusBalsa !== 'NOMEADA') {
    return {
      icon: '⚠️',
      label: `Pendente: ${missing.join(', ')}`,
      severity: 'warning',
    };
  }
  if (row.statusBalsa === 'NOMEADA') {
    return { icon: '🟠', label: 'Balsa nomeada', severity: 'named' };
  }
  if (row.statusBalsa === 'EM CARREGAMENTO') {
    return { icon: '🟡', label: 'Em carregamento', severity: 'loading' };
  }
  if (row.statusBalsa === 'CARREGADA') {
    return { icon: '🔵', label: 'Carregada', severity: 'loaded' };
  }
  return {
    icon: 'ℹ️',
    label: row.statusBalsa || 'Status não informado',
    severity: 'info',
  };
}

function getStatusVisual(status) {
  if (status === 'NOMEADA')
    return 'bg-orange-100 border-orange-300 text-orange-950';
  if (status === 'EM CARREGAMENTO')
    return 'bg-amber-100 border-amber-300 text-amber-950';
  if (status === 'CARREGADA') return 'bg-blue-50 border-blue-300 text-blue-950';
  if (status === 'AGUARDANDO FATURAMENTO')
    return 'bg-violet-50 border-violet-300 text-violet-950';
  if (status === 'FATURADA')
    return 'bg-emerald-50 border-emerald-300 text-emerald-950';
  if (status === 'PENDENTE' || status === 'CANCELADA')
    return 'bg-red-50 border-red-300 text-red-950';
  return 'bg-white border-slate-200 text-slate-900';
}

function StatusPill({ status }) {
  return (
    <span
      className={`rounded-full border px-3 py-1 text-xs font-black ${getStatusVisual(
        status
      )}`}
    >
      {status || 'VAZIA'}
    </span>
  );
}

function MapaComboio({
  rows,
  currentComboio,
  comboios,
  setCurrentComboio,
  onEdit,
  onDelete,
  onStartPosition,
  onStartMixedPart,
  onStatusChange,
}) {
  const selectedInfo = comboios.find(
    (c) => String(c.comboio) === String(currentComboio)
  );
  const formacao =
    selectedInfo?.formacao ||
    rows[0]?.formacaoComboio ||
    inferFormacao(countPhysicalBalsas(rows) || 25);
  const { linhas, fileiras } = getGridDimensions(formacao);
  const physicalRows = useMemo(
    () =>
      Array.from(getPhysicalBalsaGroups(rows).values()).map(
        buildPhysicalDisplayRow
      ),
    [rows]
  );
  const [selectedRow, setSelectedRow] = useState(physicalRows[0] || null);
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [quickForm, setQuickForm] = useState({
    cliente: 'ADM',
    produto: 'MILHO',
    terminal: 'F17',
    destino: 'TGPM',
  });

  useEffect(() => {
    if (
      !selectedRow ||
      !physicalRows.some((row) => row.id === selectedRow.id)
    ) {
      setSelectedRow(physicalRows[0] || null);
    }
  }, [physicalRows]);

  const occupiedMap = useMemo(() => {
    const map = new Map();
    physicalRows.forEach((row) => {
      const pos =
        row.linhaComboio && row.fileiraComboio
          ? {
              linha: Number(row.linhaComboio),
              fileira: Number(row.fileiraComboio),
            }
          : getPositionFromSeq(row.seq, row.formacaoComboio || formacao);
      map.set(getPositionKey(pos.linha, pos.fileira), row);
    });
    return map;
  }, [physicalRows, formacao]);

  const resumoStatus = statusBalsaOptions
    .map((status) => ({
      status,
      qtd: physicalRows.filter(
        (row) =>
          (row.statusBalsa ||
            (Number(row.peso || 0) > 0 ? 'FATURADA' : 'EM CARREGAMENTO')) ===
          status
      ).length,
    }))
    .filter((item) => item.qtd > 0);

  const ocupadas = physicalRows.length;
  const previstas = Number(formacao) || 0;
  const vazias = Math.max(0, previstas - ocupadas);
  const progresso = Math.min(100, (ocupadas / Math.max(1, previstas)) * 100);
  const pesoTotal = rows.reduce((acc, row) => acc + Number(row.peso || 0), 0);
  const clienteResumo = groupRowsByCliente(rows).filter(
    (item) => item.balsas > 0
  );

  function handleEmptyPosition(linha, fileira, seq) {
    setSelectedRow(null);
    setSelectedPosition({ linha, fileira, seq });
  }

  function startWithQuickDefaults(statusBalsa, extra = {}) {
    if (!selectedPosition) return;
    onStartPosition(currentComboio, selectedPosition, {
      statusBalsa,
      cliente: extra.cliente || quickForm.cliente,
      produto: quickForm.produto,
      terminal: quickForm.terminal,
      destino: quickForm.destino,
    });
  }

  function handleSelectRow(row) {
    setSelectedRow(row);
    setSelectedPosition(null);
  }

  function renderBalsaCard(row, linha, fileira, seq) {
    const status = row?.statusBalsa || (row ? 'FATURADA' : 'VAZIA');
    const alertInfo = getBalsaAlertInfo(row);
    const clienteVisual = getClienteVisual(row?.cliente);
    const active =
      Boolean(selectedRow?.id && row?.id === selectedRow.id) ||
      Boolean(
        !row &&
          selectedPosition?.linha === linha &&
          selectedPosition?.fileira === fileira
      );
    const isEmpty = !row;
    const statusClass =
      row && status === 'FATURADA'
        ? `${clienteVisual.bg} ${clienteVisual.border} ${clienteVisual.text}`
        : getStatusVisual(status);
    const baseClass = isEmpty
      ? 'border-white/35 bg-white/10 text-white hover:bg-white/20'
      : statusClass;
    const selectedClass = active
      ? 'ring-2 ring-inset ring-cyan-100/80 shadow-lg'
      : 'shadow-lg shadow-slate-950/10';
    const partes = row?.partesFaturamento || [];

    return (
      <button
        key={`${linha}-${fileira}`}
        type="button"
        onClick={() =>
          row ? handleSelectRow(row) : handleEmptyPosition(linha, fileira, seq)
        }
        title={row ? alertInfo.label : `Posição ${seq} vazia`}
        className={`group relative flex h-[330px] min-h-[330px] max-h-[330px] w-[250px] min-w-[250px] flex-col overflow-hidden rounded-[40px] border-2 p-7 text-center transition-all shadow-xl shadow-slate-950/15 ${baseClass} ${selectedClass}`}
      >
        <div className="flex shrink-0 items-start justify-between gap-2">
          <span
            className={`flex h-12 w-12 items-center justify-center rounded-full text-lg font-black ${
              active
                ? 'bg-white text-[#007BAF]'
                : isEmpty
                ? 'bg-white/20 text-white'
                : 'bg-white/80 text-slate-900'
            }`}
          >
            {seq}
          </span>
          <span
            className={`rounded-full px-4 py-2 text-[13px] font-black ${
              active
                ? 'bg-white/15 text-white'
                : isEmpty
                ? 'bg-white/15 text-white'
                : 'bg-white/75 text-slate-700'
            }`}
          >
            L{linha} · F{fileira}
          </span>
        </div>

        <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-1 py-4">
          <BalsaTypeFrontShape row={row} isEmpty={isEmpty} active={active} />
          <div
            className={`mt-8 min-h-[38px] w-full px-1 text-[21px] font-black leading-[1.35] ${
              isEmpty ? 'text-white' : 'text-slate-900'
            }`}
            title={row ? getBalsaNomePrincipal(row) || 'BALSA' : 'VAZIA'}
          >
            {row ? getBalsaNomePrincipal(row) || 'BALSA' : 'VAZIA'}
          </div>
          {isEmpty && (
            <div className="mt-3 min-h-[22px] w-full px-1 text-[15px] font-bold leading-[1.3] text-white/80">
              Clique para lançar
            </div>
          )}
        </div>

        <div className="flex min-h-[70px] shrink-0 flex-col items-center justify-end gap-3">
          {row ? (
            <>
              {row.faturamentoMisto ? (
                <span className="rounded-full border border-violet-200 bg-violet-50 px-2 py-1 text-[10px] font-black text-violet-700">
                  MISTO
                </span>
              ) : (
                <ClienteBadge cliente={row.cliente} compact />
              )}
              <span className="max-w-full rounded-full bg-emerald-100 px-5 py-2 text-[14px] font-black text-emerald-700">
                {status === 'FATURADA' ? 'FATURADA' : 'EM CARGA'}
              </span>
            </>
          ) : (
            <div className="text-[11px] font-bold text-white/75">
              posição disponível
            </div>
          )}
        </div>
      </button>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden">
        <div className="bg-gradient-to-r from-[#073B4C] via-[#007BAF] to-[#009EE2] p-6 text-white">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.25em] text-cyan-100">
                Mapa operacional
              </p>
              <h2 className="mt-1 text-3xl font-black">
                Comboio {currentComboio}
              </h2>
              <p className="mt-1 text-sm text-cyan-50">
                Formação {formacao} · {linhas} linhas x {fileiras} fileiras ·
                Empurrador {selectedInfo?.empurrador || '-'}
              </p>
            </div>
            <select
              value={currentComboio}
              onChange={(e) => setCurrentComboio(e.target.value)}
              className="rounded-xl border border-white/20 bg-white/95 px-3 py-2.5 text-sm font-bold text-slate-800 outline-none focus:border-cyan-200 focus:ring-4 focus:ring-cyan-100"
            >
              {comboios.map((c) => (
                <option key={c.comboio} value={c.comboio}>
                  Comboio {c.comboio} · {c.status}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-white/15 p-4 backdrop-blur">
              <p className="text-xs font-bold text-cyan-100">Previstas</p>
              <p className="text-3xl font-black">{previstas}</p>
            </div>
            <div className="rounded-2xl bg-white/15 p-4 backdrop-blur">
              <p className="text-xs font-bold text-cyan-100">Ocupadas</p>
              <p className="text-3xl font-black">{ocupadas}</p>
            </div>
            <div className="rounded-2xl bg-white/15 p-4 backdrop-blur">
              <p className="text-xs font-bold text-cyan-100">Vazias</p>
              <p className="text-3xl font-black">{vazias}</p>
            </div>
            <div className="rounded-2xl bg-white/15 p-4 backdrop-blur">
              <p className="text-xs font-bold text-cyan-100">Peso</p>
              <p className="text-2xl font-black">{formatWeight(pesoTotal)}</p>
            </div>
          </div>
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-white"
              style={{ width: `${progresso}%` }}
            />
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 2xl:grid-cols-[minmax(0,2.8fr)_430px] gap-6 items-start">
        <Card className="p-5">
          <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h3 className="text-lg font-black text-slate-900">
                Formação visual do comboio
              </h3>
              <p className="text-sm text-slate-500">
                Visual mais limpo: cada card representa uma barcaça física.
                Faturamento misto aparece como uma única posição.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <ClienteBadge cliente="ADM" compact />
              <ClienteBadge cliente="BUNGE" compact />
              <span className="rounded-full border border-violet-200 bg-violet-50 px-3 py-1 text-[11px] font-black text-violet-700">
                MISTO
              </span>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[32px] border border-cyan-900/10 bg-gradient-to-b from-[#075f74] via-[#0b8daa] to-[#064b5b] p-5 shadow-inner">
            <div
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                background:
                  'radial-gradient(circle at 15% 10%, white, transparent 16%), radial-gradient(circle at 85% 72%, white, transparent 18%)',
              }}
            />

            <div className="relative mb-5 flex items-center justify-center">
              <div className="rounded-full bg-white/15 px-6 py-2 text-center text-white backdrop-blur">
                <div className="text-2xl leading-none">⌃</div>
                <div className="text-sm font-black tracking-[0.22em]">PROA</div>
              </div>
            </div>

            <div className="relative grid grid-cols-[40px_1fr_40px] gap-4 items-center">
              <div className="flex justify-center">
                <div className="rotate-180 [writing-mode:vertical-rl] rounded-full bg-white/10 px-2 py-4 text-xs font-black tracking-[0.22em] text-white/90">
                  BOMBORDO
                </div>
              </div>

              <div className="overflow-auto pb-2">
                <div
                  className="mx-auto inline-grid gap-4"
                  style={{
                    gridTemplateColumns: `repeat(${fileiras}, minmax(205px, 1fr))`,
                  }}
                >
                  {Array.from({ length: fileiras }).map((_, fIndex) => (
                    <div
                      key={`top-${fIndex}`}
                      className="mb-1 text-center text-[11px] font-black uppercase tracking-wide text-cyan-50/90"
                    >
                      Fileira {fIndex + 1}
                    </div>
                  ))}

                  {Array.from({ length: linhas }).map((_, lIndex) =>
                    Array.from({ length: fileiras }).map((__, fIndex) => {
                      const linha = lIndex + 1;
                      const fileira = fIndex + 1;
                      const seq = getSeqFromPosition(linha, fileira, formacao);
                      const row = occupiedMap.get(
                        getPositionKey(linha, fileira)
                      );
                      return renderBalsaCard(row, linha, fileira, seq);
                    })
                  )}

                  <div
                    className="mt-3 flex justify-center"
                    style={{
                      gridColumn: `${
                        fileiras % 2 === 0
                          ? Math.floor(fileiras / 2)
                          : Math.ceil(fileiras / 2)
                      } / span ${fileiras % 2 === 0 ? 2 : 1}`,
                    }}
                  >
                    <div className="flex flex-col items-center">
                      <div className="rounded-full bg-white/15 px-5 py-2 text-center text-white backdrop-blur">
                        <div className="text-sm font-black tracking-[0.22em]">
                          POPA
                        </div>
                        <div className="text-2xl leading-none">⌄</div>
                      </div>
                      <div className="mt-3 rounded-[22px] border-2 border-slate-700 bg-slate-800 px-7 py-4 text-center text-white shadow-xl">
                        <div className="text-2xl">🚢</div>
                        <div className="text-[10px] uppercase tracking-wide text-slate-300">
                          Empurrador
                        </div>
                        <div className="text-sm font-black">
                          {selectedInfo?.empurrador || 'ATLAS'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="[writing-mode:vertical-rl] rounded-full bg-white/10 px-2 py-4 text-xs font-black tracking-[0.22em] text-white/90">
                  BORESTE
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            <div className="rounded-2xl bg-cyan-50 border border-cyan-100 p-3">
              <b>Azul forte:</b> posição selecionada.
            </div>
            <div className="rounded-2xl bg-white border border-slate-200 p-3">
              <b>Vazia:</b> disponível para lançamento.
            </div>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-3">
              <b>Faturada:</b> com cor do cliente.
            </div>
            <div className="rounded-2xl bg-violet-50 border border-violet-100 p-3">
              <b>Misto:</b> uma barcaça com partes por cliente.
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="text-lg font-black text-slate-900">
              Resumo do comboio
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-slate-50 p-3">
                <p className="text-xs font-bold text-slate-500">Formação</p>
                <p className="text-2xl font-black">{formacao}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3">
                <p className="text-xs font-bold text-slate-500">Ocupadas</p>
                <p className="text-2xl font-black">{ocupadas}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-3">
                <p className="text-xs font-bold text-slate-500">Vazias</p>
                <p className="text-2xl font-black">{vazias}</p>
              </div>
              <div className="rounded-2xl bg-cyan-50 p-3">
                <p className="text-xs font-bold text-cyan-700">Lançamentos</p>
                <p className="text-2xl font-black text-cyan-800">
                  {rows.length}
                </p>
              </div>
              {resumoStatus.map((item) => (
                <div
                  key={item.status}
                  className={`rounded-2xl border p-3 ${getStatusVisual(
                    item.status
                  )}`}
                >
                  <p className="text-[11px] font-bold">{item.status}</p>
                  <p className="text-2xl font-black">{item.qtd}</p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-lg font-black text-slate-900">
              Resumo por cliente
            </h3>
            <div className="mt-4 space-y-3">
              {clienteResumo.length === 0 && (
                <p className="text-sm text-slate-500">
                  Nenhum cliente lançado.
                </p>
              )}
              {clienteResumo.map((item) => (
                <div
                  key={item.cliente}
                  className="rounded-2xl border border-slate-100 bg-slate-50 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <ClienteBadge cliente={item.cliente} />
                    <b className="text-sm">{formatWeight(item.peso)}</b>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.balsas} lançamento(s) · {item.nfe} nota(s)
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-lg font-black text-slate-900">
              Ações da posição
            </h3>
            {!selectedRow && selectedPosition ? (
              <div className="mt-4 space-y-3 text-sm">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <b>Posição vazia selecionada</b>
                  <br />
                  Seq.: {selectedPosition.seq}
                  <br />
                  Linha/Fileira: L{selectedPosition.linha} / F
                  {selectedPosition.fileira}
                  <br />
                  Posição:{' '}
                  {getPosicaoNautica(
                    selectedPosition.linha,
                    selectedPosition.fileira,
                    formacao
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Select
                    label="Cliente"
                    value={quickForm.cliente}
                    onChange={(v) => setQuickForm({ ...quickForm, cliente: v })}
                    options={clientes}
                  />
                  <Select
                    label="Produto"
                    value={quickForm.produto}
                    onChange={(v) => setQuickForm({ ...quickForm, produto: v })}
                    options={produtos}
                  />
                  <Select
                    label="Terminal"
                    value={quickForm.terminal}
                    onChange={(v) =>
                      setQuickForm({ ...quickForm, terminal: v })
                    }
                    options={terminais}
                  />
                  <Select
                    label="Destino"
                    value={quickForm.destino}
                    onChange={(v) => setQuickForm({ ...quickForm, destino: v })}
                    options={destinos}
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => startWithQuickDefaults('EM CARREGAMENTO')}
                    className="rounded-xl bg-[#007BAF] px-4 py-2 text-sm font-bold text-white"
                  >
                    Novo lançamento
                  </button>
                  <button
                    onClick={() =>
                      startWithQuickDefaults('NOMEADA', { cliente: 'ADM' })
                    }
                    className="rounded-xl border border-lime-200 px-4 py-2 text-sm font-bold text-lime-700 hover:bg-lime-50"
                  >
                    Nomeada ADM
                  </button>
                  <button
                    onClick={() =>
                      startWithQuickDefaults('NOMEADA', { cliente: 'BUNGE' })
                    }
                    className="rounded-xl border border-blue-200 px-4 py-2 text-sm font-bold text-blue-700 hover:bg-blue-50"
                  >
                    Nomeada BUNGE
                  </button>
                  <button
                    onClick={() => setSelectedPosition(null)}
                    className="rounded-xl border px-4 py-2 text-sm font-bold hover:bg-slate-50"
                  >
                    Limpar seleção
                  </button>
                </div>
              </div>
            ) : !selectedRow ? (
              <p className="mt-2 text-sm text-slate-500">
                Selecione uma balsa no mapa para ver detalhes.
              </p>
            ) : (
              <div className="mt-4 space-y-3 text-sm">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <b>Balsa:</b>{' '}
                  {selectedRow.codigo || selectedRow.romano || '-'}
                  <br />
                  <b>Cliente:</b> {selectedRow.cliente || '-'}
                  <br />
                  <b>Status:</b> {selectedRow.statusBalsa || '-'}
                  <br />
                  <b>Peso:</b> {formatWeight(selectedRow.peso)}
                  <br />
                  <b>Posição:</b> {selectedRow.posicaoNautica || '-'}
                </div>
                {selectedRow.faturamentoMisto && (
                  <div className="rounded-2xl border border-violet-100 bg-violet-50 p-4 text-xs text-violet-800">
                    <b>Faturamento misto:</b>
                    <br />
                    {(selectedRow.partesFaturamento || [])
                      .map(
                        (parte) =>
                          `${parte.cliente}: ${formatWeight(parte.peso)}`
                      )
                      .join(' · ')}
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() =>
                      onEdit(selectedRow.partesFaturamento?.[0] || selectedRow)
                    }
                    className="rounded-xl bg-[#007BAF] px-4 py-2 text-sm font-bold text-white"
                  >
                    Editar
                  </button>
                  {onStartMixedPart && (
                    <button
                      onClick={() => onStartMixedPart(selectedRow)}
                      className="rounded-xl border border-violet-200 px-4 py-2 text-sm font-bold text-violet-700 hover:bg-violet-50"
                    >
                      Adicionar parte mista
                    </button>
                  )}
                  <button
                    onClick={() =>
                      onStatusChange(
                        selectedRow.partesFaturamento?.[0] || selectedRow,
                        'NOMEADA',
                        { cliente: 'ADM' }
                      )
                    }
                    className="rounded-xl border border-lime-200 px-4 py-2 text-sm font-bold text-lime-700 hover:bg-lime-50"
                  >
                    Nomeada ADM
                  </button>
                  <button
                    onClick={() =>
                      onStatusChange(
                        selectedRow.partesFaturamento?.[0] || selectedRow,
                        'NOMEADA',
                        { cliente: 'BUNGE' }
                      )
                    }
                    className="rounded-xl border border-blue-200 px-4 py-2 text-sm font-bold text-blue-700 hover:bg-blue-50"
                  >
                    Nomeada BUNGE
                  </button>
                  <button
                    onClick={() =>
                      onStatusChange(
                        selectedRow.partesFaturamento?.[0] || selectedRow,
                        'EM CARREGAMENTO'
                      )
                    }
                    className="rounded-xl border border-amber-200 px-4 py-2 text-sm font-bold text-amber-700 hover:bg-amber-50"
                  >
                    Em carregamento
                  </button>
                  <button
                    onClick={() =>
                      onStatusChange(
                        selectedRow.partesFaturamento?.[0] || selectedRow,
                        'FATURADA'
                      )
                    }
                    className="rounded-xl border px-4 py-2 text-sm font-bold hover:bg-emerald-50"
                  >
                    Marcar faturada
                  </button>
                  <button
                    onClick={() =>
                      onDelete(
                        selectedRow.partesFaturamento?.[0] || selectedRow
                      )
                    }
                    className="rounded-xl border border-red-200 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50"
                  >
                    Excluir
                  </button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}

function Pendencias({ rows, currentComboio, onEdit, onStatusChange }) {
  const pendencias = rows.filter((row) => {
    const status = row.statusBalsa || 'FATURADA';
    if (status !== 'FATURADA') return true;
    return !row.peso || !row.nfs || !row.mdf || !row.lacres || !row.origem;
  });

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-xl font-bold">
          Pendências · Comboio {currentComboio}
        </h2>
        <p className="text-sm text-slate-500">
          Balsas que ainda precisam de ação operacional ou conferência
          documental.
        </p>
      </Card>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {pendencias.length === 0 && (
          <Card className="p-6 xl:col-span-3">
            <p className="text-sm text-emerald-700 font-bold">
              Nenhuma pendência encontrada para este comboio.
            </p>
          </Card>
        )}
        {pendencias.map((row) => {
          const faltando = [];
          if (!row.peso) faltando.push('peso');
          if (!row.nfs) faltando.push('CT-e');
          if (!row.mdf) faltando.push('MDF');
          if (!row.lacres) faltando.push('lacres');
          if (!row.origem) faltando.push('origem');
          return (
            <Card key={row.id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-500">Seq. {row.seq}</p>
                  <h3 className="text-2xl font-black text-[#007BAF]">
                    {row.romano || row.codigo}
                  </h3>
                  <p className="text-sm text-slate-500">
                    {row.cliente || '-'} · {row.produto || '-'}
                  </p>
                </div>
                <StatusPill status={row.statusBalsa || 'FATURADA'} />
              </div>
              <div className="mt-4 rounded-2xl bg-slate-50 p-3 text-sm">
                <b>Faltando:</b>{' '}
                {faltando.length
                  ? faltando.join(', ')
                  : 'sem campos obrigatórios pendentes'}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={() => onEdit(row)}
                  className="rounded-xl bg-[#007BAF] px-4 py-2 text-sm font-bold text-white"
                >
                  Editar
                </button>
                <button
                  onClick={() => onStatusChange(row, 'FATURADA')}
                  className="rounded-xl border px-4 py-2 text-sm font-bold hover:bg-emerald-50"
                >
                  Marcar faturada
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function onlyDigits(value) {
  return String(value || '')
    .split('')
    .filter((ch) => '0123456789'.includes(ch))
    .join('');
}

function getBdIssues(rows) {
  const validClientes = new Set(clientes);
  const seqMap = new Map();

  rows.forEach((row) => {
    const key = `${row.comboio || ''}|${row.seq || ''}`;
    if (!seqMap.has(key)) seqMap.set(key, []);
    seqMap.get(key).push(row);
  });

  function seqRepetidaEhMistaComplementar(row) {
    const seqKey = `${row.comboio || ''}|${row.seq || ''}`;
    const grupoSeq = seqMap.get(seqKey) || [];
    if (grupoSeq.length <= 1) return false;

    const physicalKeys = new Set(
      grupoSeq.map((item) =>
        String(item.grupoBalsaId || getPhysicalBalsaKey(item))
      )
    );
    const clientesSeq = new Set(
      grupoSeq.map((item) => String(item.cliente || '').trim()).filter(Boolean)
    );
    const algumMisto = grupoSeq.some((item) => Boolean(item.faturamentoMisto));

    // Quando é a mesma barcaça física na mesma sequência, mas dividida em mais de um cliente,
    // não é duplicidade: é faturamento misto, e os pesos se complementam.
    return physicalKeys.size === 1 && (algumMisto || clientesSeq.size > 1);
  }

  const issues = [];
  rows.forEach((row) => {
    const problemas = [];
    const seqKey = `${row.comboio || ''}|${row.seq || ''}`;
    if (!row.comboio) problemas.push('Sem comboio');
    if (!row.romano && !row.codigo) problemas.push('Sem barcaça');
    if (!row.peso || Number(row.peso) <= 0) problemas.push('Sem peso');
    if (!row.produto) problemas.push('Sem produto');
    if (!row.cliente) problemas.push('Sem cliente');
    else if (!validClientes.has(row.cliente))
      problemas.push('Cliente fora da lista');
    if (!row.terminal) problemas.push('Sem terminal');
    if (!row.data) problemas.push('Sem data faturada');
    if (!row.seq) problemas.push('Sem sequência');
    if (
      row.seq &&
      seqMap.get(seqKey)?.length > 1 &&
      !seqRepetidaEhMistaComplementar(row)
    )
      problemas.push('Seq. repetida no comboio');
    if (problemas.length) issues.push({ row, problemas });
  });
  return issues;
}

function getBdMixedRows(rows) {
  return Array.from(getPhysicalBalsaGroups(rows || []).values())
    .map(buildPhysicalDisplayRow)
    .filter((row) => row.faturamentoMisto)
    .sort((a, b) => Number(a.seq || 0) - Number(b.seq || 0));
}

function Auditoria({ auditLog, setAuditLog }) {
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">Auditoria de Alterações</h2>
            <p className="text-sm text-slate-500">
              Registro de criações, alterações, exclusões, mudanças de status e
              fechamento de comboio.
            </p>
          </div>
          <button
            onClick={() => {
              if (
                window.confirm('Deseja limpar todo o histórico de auditoria?')
              )
                setAuditLog([]);
            }}
            className="rounded-xl border border-red-200 px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50"
          >
            Limpar auditoria
          </button>
        </div>
      </Card>
      <Card className="p-6">
        <div className="overflow-auto rounded-2xl border border-slate-200">
          <table className="min-w-full text-sm">
            <thead className="bg-[#007BAF] text-white sticky top-0">
              <tr>
                {[
                  'DATA/HORA',
                  'USUÁRIO',
                  'AÇÃO',
                  'COMBOIO',
                  'BALSA',
                  'SEQ.',
                  'DETALHES',
                ].map((h) => (
                  <th
                    key={h}
                    className="px-3 py-3 text-left font-bold whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {auditLog.map((item) => (
                <tr key={item.id} className="hover:bg-cyan-50/40">
                  <td className="px-3 py-3 whitespace-nowrap">
                    {datetimeBR(item.dataHora)}
                  </td>
                  <td className="px-3 py-3 font-bold">{item.usuario}</td>
                  <td className="px-3 py-3">
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-black">
                      {item.acao}
                    </span>
                  </td>
                  <td className="px-3 py-3">{item.comboio || '-'}</td>
                  <td className="px-3 py-3">{item.balsa || '-'}</td>
                  <td className="px-3 py-3">{item.seq || '-'}</td>
                  <td className="px-3 py-3 max-w-[520px] text-xs text-slate-600">
                    {item.campos?.length
                      ? `Campos: ${item.campos.join(', ')}`
                      : item.campo
                      ? `${item.campo}: ${item.anterior || '-'} → ${
                          item.novo || '-'
                        }`
                      : item.acao === 'COMBOIO FINALIZADO'
                      ? 'Comboio fechado após validação'
                      : 'Registro salvo'}
                  </td>
                </tr>
              ))}
              {auditLog.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-6 text-center text-slate-500">
                    Nenhum registro de auditoria ainda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function ConferenciaBD({ rows, comboios }) {
  const issues = useMemo(() => getBdIssues(rows), [rows]);
  const mixedRows = useMemo(() => getBdMixedRows(rows), [rows]);
  const issueCounter = useMemo(() => {
    const counter = {};
    issues.forEach((item) =>
      item.problemas.forEach((p) => (counter[p] = (counter[p] || 0) + 1))
    );
    return Object.entries(counter).sort((a, b) => b[1] - a[1]);
  }, [issues]);
  const maxComboio = Math.max(...rows.map((r) => Number(r.comboio) || 0));
  const maxId = Math.max(...rows.map((r) => Number(onlyDigits(r.id)) || 0));
  const totalPeso = rows.reduce((acc, r) => acc + Number(r.peso || 0), 0);

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-xl font-bold">Conferência do Banco Importado</h2>
        <p className="mt-1 text-sm text-slate-500">
          Use esta tela para validar se a base puxada da aba BD está consistente
          antes de consultar, editar ou gerar documentos.
        </p>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <Kpi
          title="Registros"
          value={rows.length}
          desc="Linhas no banco"
          icon={Database}
        />
        <Kpi
          title="Comboios"
          value={comboios.length}
          desc="Atual e antigos"
          icon={Ship}
        />
        <Kpi
          title="Último comboio"
          value={maxComboio || '-'}
          desc="Maior número localizado"
          icon={Clock}
        />
        <Kpi
          title="Último ID"
          value={maxId || '-'}
          desc="Maior ID localizado"
          icon={FileText}
        />
        <Kpi
          title="Peso total"
          value={formatWeight(totalPeso)}
          desc="Todos os registros"
          icon={Layers}
        />
        <Kpi
          title="Mistas"
          value={mixedRows.length}
          desc="Pesos complementares"
          icon={PackageCheck}
        />
      </div>

      {mixedRows.length > 0 && (
        <Card className="p-6 border-violet-100 bg-violet-50/40">
          <h3 className="text-lg font-black text-violet-800">
            Barcaças mistas identificadas
          </h3>
          <p className="mt-1 text-sm text-violet-700">
            Essas linhas repetem a mesma sequência porque representam a mesma
            barcaça física dividida entre clientes. Não são duplicidade; os
            pesos se complementam.
          </p>
          <div className="mt-4 overflow-auto rounded-2xl border border-violet-100 bg-white">
            <table className="min-w-full text-sm">
              <thead className="bg-violet-600 text-white">
                <tr>
                  {[
                    'Comboio',
                    'Seq.',
                    'Balsa',
                    'Clientes',
                    'Peso total',
                    'Partes',
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-3 py-3 text-left whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-violet-50">
                {mixedRows.map((row) => (
                  <tr key={row.grupoBalsaId || row.id}>
                    <td className="px-3 py-3">{row.comboio}</td>
                    <td className="px-3 py-3 font-black text-violet-700">
                      {row.seq}
                    </td>
                    <td className="px-3 py-3 font-bold">
                      {getBalsaNomePrincipal(row) || row.romano || row.codigo}
                    </td>
                    <td className="px-3 py-3">
                      {row.clientesMistos?.join(' / ') || 'MISTO'}
                    </td>
                    <td className="px-3 py-3 text-right font-bold">
                      {formatWeight(row.peso)}
                    </td>
                    <td className="px-3 py-3 text-xs text-slate-600">
                      {(row.partesFaturamento || [])
                        .map(
                          (parte) =>
                            `${parte.cliente}: ${formatWeight(parte.peso)}`
                        )
                        .join(' · ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="p-6 xl:col-span-1">
          <h3 className="text-lg font-black">Alertas encontrados</h3>
          <p className="mt-1 text-sm text-slate-500">
            Alguns alertas podem ser normais, como sequência repetida em
            faturamento parcial. O sistema mostra para validação.
          </p>
          <div className="mt-4 space-y-3">
            {issueCounter.length === 0 && (
              <div className="rounded-2xl bg-emerald-50 p-4 text-sm font-bold text-emerald-700">
                Nenhuma inconsistência básica encontrada.
              </div>
            )}
            {issueCounter.map(([name, count]) => (
              <div
                key={name}
                className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3 text-sm"
              >
                <span className="font-semibold">{name}</span>
                <span className="rounded-full bg-white px-3 py-1 font-black text-[#007BAF]">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 xl:col-span-2">
          <h3 className="text-lg font-black mb-4">Linhas para revisar</h3>
          <div className="overflow-auto rounded-2xl border max-h-[520px]">
            <table className="min-w-full text-sm">
              <thead className="bg-[#007BAF] text-white sticky top-0">
                <tr>
                  {[
                    'ID',
                    'Comboio',
                    'Seq.',
                    'Balsa',
                    'Código',
                    'Cliente',
                    'Peso',
                    'Terminal',
                    'Problema',
                  ].map((h) => (
                    <th
                      key={h}
                      className="px-3 py-3 text-left whitespace-nowrap"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {issues.slice(0, 250).map(({ row, problemas }) => (
                  <tr
                    key={`${row.id}-${row.comboio}-${row.seq}-${problemas.join(
                      '-'
                    )}`}
                    className="hover:bg-amber-50/60"
                  >
                    <td className="px-3 py-3 font-bold">{row.id}</td>
                    <td className="px-3 py-3">{row.comboio}</td>
                    <td className="px-3 py-3">{row.seq}</td>
                    <td className="px-3 py-3">{row.romano}</td>
                    <td className="px-3 py-3">{row.codigo}</td>
                    <td className="px-3 py-3">{row.cliente}</td>
                    <td className="px-3 py-3 text-right">
                      {formatWeight(row.peso)}
                    </td>
                    <td className="px-3 py-3">{row.terminal}</td>
                    <td className="px-3 py-3">
                      <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">
                        {problemas.join(' / ')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {issues.length > 250 && (
            <p className="mt-3 text-xs text-slate-500">
              Exibindo os primeiros 250 alertas de {issues.length}. Use a busca
              no BD para localizar os demais.
            </p>
          )}
        </Card>
      </div>
    </div>
  );
}

function Malote({ rows, metrics, currentComboio }) {
  const first = rows[0] || {};
  return (
    <div className="space-y-6">
      <Card className="p-6 print:shadow-none print:border-none">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">
              Gerar Doc. Malote · Comboio {currentComboio}
            </h2>
            <p className="text-sm text-slate-500">
              Prévia para impressão dos documentos do comboio selecionado.
            </p>
          </div>
          <button
            onClick={() => printDocument()}
            className="rounded-xl bg-[#007BAF] px-5 py-3 text-sm font-bold text-white flex items-center gap-2"
          >
            <Printer size={16} />
            Imprimir
          </button>
        </div>
      </Card>
      <Card className="p-8 bg-white max-w-5xl mx-auto print:shadow-none print:border-none">
        <div className="text-center border-b pb-5">
          <div className="text-sm uppercase tracking-[0.25em] text-slate-500">
            Transportes Bertolini Ltda
          </div>
          <h1 className="mt-2 text-3xl font-black">MALOTE DE FATURAMENTO</h1>
          <p className="mt-1 text-slate-500">
            Comboio {currentComboio} · Empurrador {first.empurrador || '-'} ·
            Miritituba - PA
          </p>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
          <div className="rounded-2xl border p-4">
            <b>Total de balsas</b>
            <br />
            {metrics.balsas}
          </div>
          <div className="rounded-2xl border p-4">
            <b>Peso total</b>
            <br />
            {formatWeight(metrics.total)}
          </div>
          <div className="rounded-2xl border p-4">
            <b>Qtde NF-e</b>
            <br />
            {metrics.nfe}
          </div>
        </div>
        <div className="mt-6 overflow-hidden rounded-2xl border">
          <table className="w-full text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3 text-left">Ordem</th>
                <th className="p-3 text-left">Balsa</th>
                <th className="p-3 text-left">Cliente</th>
                <th className="p-3 text-right">Peso</th>
                <th className="p-3 text-left">MDF</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="p-3">{r.seq}º</td>
                  <td className="p-3 font-bold">{r.romano}</td>
                  <td className="p-3">{r.cliente}</td>
                  <td className="p-3 text-right">{formatWeight(r.peso)}</td>
                  <td className="p-3">{r.mdf}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-16 text-center text-sm">
          <div className="border-t pt-3">ENTREGADOR</div>
          <div className="border-t pt-3">RECEBEDOR</div>
        </div>
      </Card>
    </div>
  );
}

function Lacres({ rows, currentComboio }) {
  const lacresRows = useMemo(() => {
    return Array.from(getPhysicalBalsaGroups(rows || []).values())
      .map(buildPhysicalDisplayRow)
      .sort((a, b) => Number(a.seq || 0) - Number(b.seq || 0));
  }, [rows]);

  const first = lacresRows[0] || rows[0] || {};
  const formacao =
    first.formacaoComboio ||
    inferFormacao(countPhysicalBalsas(rows || []) || 25);
  const { linhas, fileiras } = getGridDimensions(formacao);
  const previstas = Number(formacao) || linhas * fileiras;
  const ocupadas = lacresRows.length;

  const occupiedMap = useMemo(() => {
    const map = new Map();
    lacresRows.forEach((row) => {
      const pos =
        row.linhaComboio && row.fileiraComboio
          ? {
              linha: Number(row.linhaComboio),
              fileira: Number(row.fileiraComboio),
            }
          : getPositionFromSeq(row.seq, row.formacaoComboio || formacao);
      map.set(getPositionKey(pos.linha, pos.fileira), row);
    });
    return map;
  }, [lacresRows, formacao]);

  function renderA4LacreCell(linha, fileira) {
    const seq = getSeqFromPosition(linha, fileira, formacao);
    const row = occupiedMap.get(getPositionKey(linha, fileira));
    const lacres = splitLacres(row?.lacres);
    const isMisto = Boolean(row?.faturamentoMisto);
    const clienteLabel = isMisto ? 'MISTO' : row?.cliente || '-';
    const balsa = row
      ? getBalsaNomePrincipal(row) || row.romano || row.codigo || '-'
      : 'VAZIA';

    return (
      <div
        key={`a4-lacre-${linha}-${fileira}`}
        className={`rounded-lg border p-1.5 text-[9px] leading-tight ${
          row
            ? 'border-slate-500 bg-white'
            : 'border-slate-300 bg-slate-50 text-slate-400'
        }`}
        style={{ minHeight: '34mm', pageBreakInside: 'avoid' }}
      >
        <div className="flex items-center justify-between gap-1 border-b border-slate-200 pb-1">
          <span className="font-black text-[#007BAF]">{seq}</span>
          <span className="font-bold text-slate-500">
            L{linha}/F{fileira}
          </span>
        </div>

        <div className="mt-1 text-center">
          <div
            className="truncate text-[11px] font-black text-slate-900"
            title={balsa}
          >
            {balsa}
          </div>
          <div
            className="mt-0.5 truncate text-[8px] font-bold text-slate-600"
            title={clienteLabel}
          >
            {clienteLabel}
          </div>
        </div>

        {row ? (
          <div className="mt-1 grid grid-cols-2 gap-0.5">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="rounded border border-slate-200 px-1 py-0.5 text-center"
              >
                <span className="font-bold text-slate-500">L{index + 1}</span>{' '}
                <span className="font-black text-slate-900">
                  {lacres[index] || '-'}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-5 text-center text-[10px] font-black text-slate-400">
            SEM BALSA
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="p-6 print:hidden">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-xl font-bold">
              Controle de Lacres · Comboio {currentComboio}
            </h2>
            <p className="text-sm text-slate-500">
              A formação segue a posição do mapa do comboio, mas em modelo
              compacto para caber em uma folha A4.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-xl bg-cyan-50 px-4 py-3 text-sm font-black text-[#007BAF]">
              {ocupadas}/{previstas} posições
            </span>
            <button
              onClick={() => printDocument('Controle de Lacres')}
              className="rounded-xl bg-[#007BAF] px-5 py-3 text-sm font-bold text-white flex items-center gap-2"
            >
              <Printer size={16} />
              Imprimir A4
            </button>
          </div>
        </div>
      </Card>

      <Card
        className="mx-auto bg-white p-5 print:shadow-none print:border-none"
        data-print-area="true"
        data-a4-page="true"
        style={{ width: '194mm', minHeight: '281mm' }}
      >
        <div className="border-b border-slate-900 pb-2 text-center">
          <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-slate-500">
            Transportes Bertolini Ltda
          </div>
          <h1 className="mt-1 text-xl font-black uppercase text-slate-900">
            Controle de Lacres
          </h1>
          <p className="mt-1 text-[11px] text-slate-600">
            Comboio <b>{currentComboio}</b> · Formação <b>{formacao}</b> ·
            Empurrador <b>{first.empurrador || '-'}</b> · {ocupadas}/{previstas}{' '}
            posições
          </p>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2 text-[9px]">
          <div className="rounded border border-slate-300 p-1.5">
            <b>Vistoria:</b> {first.vistoria || '-'}
          </div>
          <div className="rounded border border-slate-300 p-1.5">
            <b>Saída MIR:</b> {datetimeBR(first.saidaMir) || '-'}
          </div>
          <div className="rounded border border-slate-300 p-1.5">
            <b>Produto:</b> {first.produto || '-'}
          </div>
          <div className="rounded border border-slate-300 p-1.5">
            <b>Data:</b> {new Date().toLocaleDateString('pt-BR')}
          </div>
        </div>

        <div className="mt-3 rounded-lg border border-slate-900 p-2">
          <div className="text-center text-[10px] font-black tracking-[0.2em] text-slate-700">
            PROA
          </div>

          <div
            className="mt-1 grid gap-1.5"
            style={{ gridTemplateColumns: `repeat(${fileiras}, 1fr)` }}
          >
            {Array.from({ length: fileiras }).map((_, fIndex) => (
              <div
                key={`a4-lacre-head-${fIndex}`}
                className="rounded bg-slate-100 py-1 text-center text-[8px] font-black uppercase text-slate-600"
              >
                Fileira {fIndex + 1}
              </div>
            ))}

            {Array.from({ length: linhas }).map((_, lIndex) =>
              Array.from({ length: fileiras }).map((__, fIndex) =>
                renderA4LacreCell(lIndex + 1, fIndex + 1)
              )
            )}
          </div>

          <div className="mt-2 grid grid-cols-3 items-center text-[9px] font-black text-slate-600">
            <div>BOMBORDO</div>
            <div className="text-center">
              POPA · EMPURRADOR {first.empurrador || '-'}
            </div>
            <div className="text-right">BORESTE</div>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-6 text-center text-[10px]">
          <div className="border-t border-slate-900 pt-2">
            Responsável pela conferência
          </div>
          <div className="border-t border-slate-900 pt-2">
            Responsável pelo recebimento
          </div>
        </div>
      </Card>
    </div>
  );
}

function groupRowsByCliente(rows) {
  const grouped = new Map();
  rows.forEach((row) => {
    const cliente = getClienteBase(row.cliente);
    if (!grouped.has(cliente)) grouped.set(cliente, []);
    grouped.get(cliente).push(row);
  });
  return Array.from(grouped.entries()).map(([cliente, itens]) => ({
    cliente,
    rows: itens,
    peso: itens.reduce((acc, row) => acc + Number(row.peso || 0), 0),
    nfe: itens.reduce((acc, row) => acc + Number(row.qtdNfe || 0), 0),
    balsas: itens.length,
    lancamentos: itens.length,
    clientesOriginais: Array.from(
      new Set(itens.map((row) => row.cliente).filter(Boolean))
    ),
  }));
}

function TermoResponsabilidade({ rows, metrics, currentComboio }) {
  const first = rows[0] || {};
  const clientesTermo =
    Array.from(new Set(rows.map((r) => r.cliente).filter(Boolean))).join(
      ', '
    ) || '-';
  const formacao = first.formacaoComboio || inferFormacao(rows.length);
  const qtdBalsasTermo =
    metrics.balsas || countPhysicalBalsas(rows) || rows.length;
  const textoBalsasTermo =
    qtdBalsasTermo === 1 ? '1 balsa' : `${qtdBalsasTermo} balsas`;
  const textoDocumentacaoBalsas =
    qtdBalsasTermo === 1 ? 'da 1 balsa' : `das ${qtdBalsasTermo} balsas`;
  const textoDocumentosBalsas =
    qtdBalsasTermo === 1 ? 'da respectiva balsa' : 'das respectivas balsas';

  return (
    <div className="space-y-6">
      <Card className="p-6 print:shadow-none print:border-none">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">
              Termo de Responsabilidade · Comboio {currentComboio}
            </h2>
            <p className="text-sm text-slate-500">
              Documento para impressão, vinculado ao comboio selecionado e ao
              banco de faturamento.
            </p>
          </div>
          <button
            onClick={() => printDocument()}
            className="rounded-xl bg-[#007BAF] px-5 py-3 text-sm font-bold text-white flex items-center gap-2"
          >
            <Printer size={16} />
            Imprimir termo
          </button>
        </div>
      </Card>

      <Card className="p-10 bg-white max-w-5xl mx-auto print:shadow-none print:border-none">
        <div className="text-center border-b pb-6">
          <div className="text-sm uppercase tracking-[0.25em] text-slate-500">
            Transportes Bertolini Ltda
          </div>
          <h1 className="mt-2 text-3xl font-black uppercase">
            Termo de Responsabilidade
          </h1>
          <p className="mt-1 text-slate-500">
            Faturamento Gestão Unificada · Comboio {currentComboio}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="rounded-2xl border p-4">
            <b>Comboio</b>
            <br />
            {currentComboio}
          </div>
          <div className="rounded-2xl border p-4">
            <b>Formação</b>
            <br />
            {formacao} barcaças
          </div>
          <div className="rounded-2xl border p-4">
            <b>Empurrador</b>
            <br />
            {first.empurrador || '-'}
          </div>
          <div className="rounded-2xl border p-4">
            <b>Saída MIR</b>
            <br />
            {datetimeBR(first.saidaMir) || '-'}
          </div>
          <div className="rounded-2xl border p-4">
            <b>Total lançado</b>
            <br />
            {metrics.balsas} barcaças
          </div>
          <div className="rounded-2xl border p-4">
            <b>Peso total</b>
            <br />
            {formatWeight(metrics.total)}
          </div>
        </div>

        <div className="mt-8 text-sm leading-7 text-slate-700">
          <p>
            Declaro ter recebido o malote referente ao comboio {currentComboio},
            contendo os faturamentos e a documentação {textoDocumentacaoBalsas}{' '}
            que compõem o referido comboio.
          </p>
          <p className="mt-4">
            O malote contém os documentos {textoDocumentosBalsas}, incluindo
            CT-e/DACTE, MDF-e, relação de lacres, passes de saída, autorização
            de viagem e demais documentos operacionais disponíveis no momento da
            entrega.
          </p>
          <p className="mt-4">
            A partir do recebimento, a guarda, conservação e transporte do
            malote até a cidade de destino ficam sob responsabilidade do
            comandante responsável pelo comboio, devendo os documentos serem
            mantidos íntegros até a entrega final.
          </p>
          <p className="mt-4">
            Clientes envolvidos: <b>{clientesTermo}</b>. Produto predominante:{' '}
            <b>{first.produto || '-'}</b>. Terminal(is):{' '}
            <b>
              {Array.from(
                new Set(rows.map((r) => r.terminal).filter(Boolean))
              ).join(' / ') || '-'}
            </b>
            .
          </p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border">
          <table className="w-full text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3 text-left">Seq.</th>
                <th className="p-3 text-left">Balsa</th>
                <th className="p-3 text-left">Cliente</th>
                <th className="p-3 text-right">Peso</th>
                <th className="p-3 text-left">MDF</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows.map((r) => (
                <tr key={r.id}>
                  <td className="p-3">{r.seq}</td>
                  <td className="p-3 font-bold">{r.romano || r.codigo}</td>
                  <td className="p-3">{r.cliente}</td>
                  <td className="p-3 text-right">{formatWeight(r.peso)}</td>
                  <td className="p-3">{r.mdf}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-16 text-center text-sm">
          <div className="border-t pt-3">Responsável pela conferência</div>
          <div className="border-t pt-3">Responsável pelo recebimento</div>
        </div>
      </Card>
    </div>
  );
}

function getClienteRazao(cliente) {
  const c = String(cliente || '').toUpperCase();
  if (c.includes('ADM')) return 'ADM DO BRASIL LTDA';
  if (c.includes('BUNGE') || c.includes('VITERRA'))
    return 'BUNGE LTDA / VITERRA';
  if (c.includes('CARGILL')) return 'CARGILL AGRÍCOLAS S/A';
  if (c.includes('AMAGGI')) return 'AMAGGI EXPORT E IMPORT LTDA';
  if (c.includes('HIDROVIAS')) return 'HIDROVIAS DO BRASIL S/A';
  return cliente || 'CLIENTE NÃO INFORMADO';
}

function splitLacres(value) {
  const text = String(value || '').trim();
  if (!text) return [];

  const normalized = text
    .replace(new RegExp('[ \t\r\n]+', 'g'), '')
    .replace(new RegExp('[/;,]+', 'g'), '-');
  const parts = normalized.split('-').filter(Boolean);

  if (parts.length === 2) {
    const start = Number(parts[0]);
    const end = Number(parts[1]);
    const isSimpleRange =
      Number.isInteger(start) &&
      Number.isInteger(end) &&
      end >= start &&
      end - start === 5;
    if (isSimpleRange) {
      return Array.from({ length: 6 }, (_, index) => String(start + index));
    }
  }

  return parts;
}

function getDactes(row) {
  return row.cte || row.dactes || row.nfs || '-';
}

function getBalsaTitulo(row) {
  return row.codigo || row.romano || row.balsa || '-';
}

function Capas({ rows, metrics, currentComboio }) {
  const [selectedId, setSelectedId] = useState(rows[0]?.id || '');
  const [printMode, setPrintMode] = useState('single');

  useEffect(() => {
    if (!rows.some((row) => row.id === selectedId)) {
      setSelectedId(rows[0]?.id || '');
    }
  }, [rows, selectedId]);

  useEffect(() => {
    function resetPrintMode() {
      setPrintMode('single');
    }
    window.addEventListener('afterprint', resetPrintMode);
    return () => window.removeEventListener('afterprint', resetPrintMode);
  }, []);

  function imprimirCapaSelecionada() {
    flushSync(() => setPrintMode('single'));
    printDocument();
  }

  function imprimirTodasCapas() {
    flushSync(() => setPrintMode('all'));
    printDocument();
  }

  const selected = rows.find((row) => row.id === selectedId) || rows[0] || {};
  const balsasCliente = rows.filter((row) => row.cliente === selected.cliente);
  const lacres = splitLacres(selected.lacres);
  const formacao = selected.formacaoComboio || inferFormacao(rows.length);
  const origem = selected.origem || 'TBL - MIR';
  const destino = selected.destino || 'BARCARENA-PA';
  const volume = formatWeight(selected.peso || 0);
  const executor = selected.faturista || '';
  const recebedor = '';

  if (!rows.length) {
    return (
      <Card className="p-6">
        <h2 className="text-xl font-bold">Capas</h2>
        <p className="text-sm text-slate-500">
          Nenhuma balsa localizada no comboio selecionado.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="p-6 print:shadow-none print:border-none">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">
              Capa e Cópias AFRMM · Comboio {currentComboio}
            </h2>
            <p className="text-sm text-slate-500">
              Modelo igual à aba da planilha: Documentos de Balsa, Relação de
              Lacres, Cópias DACTES/MDFE e Cópias AFRMM.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-3">
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-[#007BAF] focus:ring-4 focus:ring-cyan-100"
            >
              {rows.map((row) => (
                <option key={row.id} value={row.id}>
                  {row.seq}º · {getBalsaTitulo(row)} · {row.cliente}
                </option>
              ))}
            </select>
            <button
              onClick={imprimirCapaSelecionada}
              className="rounded-xl bg-[#007BAF] px-5 py-3 text-sm font-bold text-white flex items-center gap-2"
            >
              <Printer size={16} />
              Imprimir capa
            </button>
            <button
              onClick={imprimirTodasCapas}
              className="rounded-xl border border-[#007BAF] px-5 py-3 text-sm font-bold text-[#007BAF] flex items-center gap-2 hover:bg-cyan-50"
            >
              <Printer size={16} />
              Imprimir todas
            </button>
          </div>
        </div>
      </Card>

      {printMode === 'all' && (
        <div className="space-y-8">
          {rows.map((row) => (
            <CapaDocumento
              key={row.id}
              selected={row}
              rows={rows}
              metrics={metrics}
              currentComboio={currentComboio}
            />
          ))}
        </div>
      )}

      <Card
        className={`${
          printMode === 'all' ? 'hidden' : ''
        } bg-white max-w-6xl mx-auto print:shadow-none print:border-none print:max-w-none`}
      >
        <div className="p-8">
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-8">
            <div>
              <div className="border border-slate-900">
                <div className="bg-[#007BAF] text-white text-center font-black text-2xl py-3 uppercase tracking-wide">
                  DOCUMENTOS DE BALSA
                </div>
                <div className="bg-slate-100 text-center font-black text-xl py-2 border-t border-slate-900 uppercase">
                  {getClienteRazao(selected.cliente)}
                </div>
                <div className="bg-white text-center font-bold py-2 border-t border-slate-900">
                  Composição de Load
                </div>

                <div className="grid grid-cols-6 border-t border-slate-900 text-sm">
                  <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
                    PRODUTO:
                  </div>
                  <div className="p-2 border-r border-slate-900">
                    {selected.produto || '-'}
                  </div>
                  <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
                    ORIGEM:
                  </div>
                  <div className="p-2 border-r border-slate-900">TBL - MIR</div>
                  <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
                    DESTINO:
                  </div>
                  <div className="p-2">{destino}</div>
                </div>

                <div className="grid grid-cols-6 border-t border-slate-900 text-sm">
                  <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
                    BALSA:
                  </div>
                  <div className="p-2 border-r border-slate-900">
                    {selected.romano || selected.balsa || '-'}
                  </div>
                  <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
                    TBL:
                  </div>
                  <div className="p-2 border-r border-slate-900">
                    {selected.empurrador || '-'}
                  </div>
                  <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
                    PESO
                  </div>
                  <div className="p-2 font-black text-right">{volume}</div>
                </div>

                <div className="grid grid-cols-12 border-t border-slate-900 text-sm font-black bg-slate-100">
                  <div className="p-2 border-r border-slate-900 col-span-2">
                    QTDE NF-e
                  </div>
                  <div className="p-2 border-r border-slate-900 col-span-2">
                    LOAD
                  </div>
                  <div className="p-2 border-r border-slate-900 col-span-3">
                    ORIGEM
                  </div>
                  <div className="p-2 border-r border-slate-900 col-span-3">
                    DACTES
                  </div>
                  <div className="p-2 col-span-2 text-right">VOLUME</div>
                </div>
                <div className="grid grid-cols-12 border-t border-slate-900 text-sm min-h-28">
                  <div className="p-2 border-r border-slate-900 col-span-2">
                    {selected.qtdNfe || '-'}
                  </div>
                  <div className="p-2 border-r border-slate-900 col-span-2">
                    {selected.controle || '-'}
                  </div>
                  <div className="p-2 border-r border-slate-900 col-span-3 whitespace-pre-line">
                    {origem}
                  </div>
                  <div className="p-2 border-r border-slate-900 col-span-3 break-words">
                    {getDactes(selected)}
                  </div>
                  <div className="p-2 col-span-2 text-right font-black">
                    {volume}
                  </div>
                </div>
              </div>

              <div className="mt-5 border border-slate-900">
                <div className="bg-[#007BAF] text-white font-black text-center py-2 uppercase">
                  RELAÇÃO DE LACRES
                </div>
                <div className="grid grid-cols-6 border-t border-slate-900 text-sm">
                  <div className="p-2 font-black border-r border-slate-900 bg-slate-50 col-span-2">
                    RELAÇÃO DE LACRES
                  </div>
                  <div className="p-2 border-r border-slate-900 text-center">
                    {lacres[0] || ''}
                  </div>
                  <div className="p-2 border-r border-slate-900 text-center">
                    {lacres[1] || ''}
                  </div>
                  <div className="p-2 border-r border-slate-900 text-center">
                    {lacres[2] || ''}
                  </div>
                  <div className="p-2 text-center font-black">
                    NÚMERO MANIFESTO
                  </div>
                </div>
                <div className="grid grid-cols-6 border-t border-slate-900 text-sm">
                  <div className="p-2 col-span-2 border-r border-slate-900"></div>
                  <div className="p-2 border-r border-slate-900 text-center">
                    {lacres[3] || ''}
                  </div>
                  <div className="p-2 border-r border-slate-900 text-center">
                    {lacres[4] || ''}
                  </div>
                  <div className="p-2 border-r border-slate-900 text-center">
                    {lacres[5] || ''}
                  </div>
                  <div className="p-2 text-center">{selected.mdf || '-'}</div>
                </div>
                <div className="grid grid-cols-6 border-t border-slate-900 text-sm">
                  <div className="p-2 font-black bg-slate-50 border-r border-slate-900">
                    EXECUTOR:
                  </div>
                  <div className="p-2 col-span-5">{executor}</div>
                </div>
                <div className="grid grid-cols-6 border-t border-slate-900 text-sm min-h-12">
                  <div className="p-2 font-black bg-slate-50 border-r border-slate-900">
                    RECEBEDOR
                  </div>
                  <div className="p-2 col-span-5">{recebedor}</div>
                </div>
              </div>

              <div className="mt-5 border border-slate-900">
                <div className="bg-[#007BAF] text-white font-black text-center py-2 uppercase">
                  CÓPIAS DACTES E MDFE
                </div>
                <CopiaLinha
                  produto={selected.produto}
                  origem="TBL - MIR"
                  destino={destino}
                  balsa={selected.romano || selected.balsa}
                  tbl={selected.empurrador}
                  volume={volume}
                  executor={executor}
                  exclusivo="EXCLUSIVAMENTE PARA DALMIR MENEZES"
                />
              </div>

              <div className="my-5 text-center text-slate-500 text-xs overflow-hidden">
                ________________________________________________________________________________________________________________________
              </div>

              <div className="border border-slate-900">
                <div className="bg-[#007BAF] text-white font-black text-center py-2 uppercase">
                  CÓPIAS AFRMM
                </div>
                <CopiaLinha
                  produto={selected.produto}
                  origem="TBL - MIR"
                  destino="SANTARÉM-PA"
                  balsa={selected.romano || selected.balsa}
                  tbl={selected.empurrador}
                  volume={volume}
                  executor={executor}
                  exclusivo="EXCLUSIVAMENTE PARA SIDIOILSON MOTA PINTO"
                />
              </div>
            </div>

            <div className="space-y-5 print:hidden">
              <div className="border border-slate-900 bg-white">
                <div className="bg-slate-100 text-xs font-bold p-3 uppercase">
                  PREENCHA AS INFORMAÇÕES OBRIGATÓRIAS (*) ABAIXO E CLIQUE NO
                  BOTÃO PESQUISAR
                </div>
                <div className="grid grid-cols-4 text-sm border-t border-slate-900">
                  <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
                    BALSA *
                  </div>
                  <div className="p-2 border-r border-slate-900">
                    {selected.romano || selected.balsa || '-'}
                  </div>
                  <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
                    COMBOIO *
                  </div>
                  <div className="p-2">{currentComboio}</div>
                  <div className="p-2 font-black border-r border-t border-slate-900 bg-slate-50">
                    TBL
                  </div>
                  <div className="p-2 border-r border-t border-slate-900">
                    {selected.empurrador || '-'}
                  </div>
                  <div className="p-2 font-black border-r border-t border-slate-900 bg-slate-50">
                    CLIENTE
                  </div>
                  <div className="p-2 border-t border-slate-900">
                    {selected.cliente || '-'}
                  </div>
                </div>
              </div>

              <div className="border border-slate-900 bg-white">
                <div className="bg-slate-100 text-sm font-black p-3 text-center uppercase">
                  BALSAS {selected.cliente || ''} QUE COMPOEM O COMBOIO{' '}
                  {currentComboio}
                </div>
                <div className="max-h-80 overflow-auto">
                  {balsasCliente.map((row) => (
                    <button
                      key={row.id}
                      onClick={() => setSelectedId(row.id)}
                      className={`w-full text-left px-3 py-2 border-t text-sm ${
                        row.id === selected.id
                          ? 'bg-cyan-50 font-black text-[#007BAF]'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      {row.romano || row.balsa || '-'} -{' '}
                      {row.empurrador || row.codigo || '-'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-cyan-50 p-4 text-sm text-slate-700">
                <b>Resumo:</b>
                <br />
                Formação: {formacao} barcaças
                <br />
                Balsas no comboio: {rows.length}
                <br />
                Peso total do comboio: {formatWeight(metrics.total)}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function CapaDocumento({ selected, rows, metrics, currentComboio }) {
  const lacres = splitLacres(selected.lacres);
  const origem = selected.origem || 'TBL - MIR';
  const destino = selected.destino || 'BARCARENA-PA';
  const volume = formatWeight(selected.peso || 0);
  const executor = selected.faturista || '';
  const formacao = selected.formacaoComboio || inferFormacao(rows.length);

  return (
    <Card className="bg-white max-w-6xl mx-auto print:shadow-none print:border-none print:max-w-none print:break-after-page">
      <div className="p-8">
        <div className="border border-slate-900">
          <div className="bg-[#007BAF] text-white text-center font-black text-2xl py-3 uppercase tracking-wide">
            DOCUMENTOS DE BALSA
          </div>
          <div className="bg-slate-100 text-center font-black text-xl py-2 border-t border-slate-900 uppercase">
            {getClienteRazao(selected.cliente)}
          </div>
          <div className="bg-white text-center font-bold py-2 border-t border-slate-900">
            Composição de Load
          </div>

          <div className="grid grid-cols-6 border-t border-slate-900 text-sm">
            <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
              PRODUTO:
            </div>
            <div className="p-2 border-r border-slate-900">
              {selected.produto || '-'}
            </div>
            <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
              ORIGEM:
            </div>
            <div className="p-2 border-r border-slate-900">TBL - MIR</div>
            <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
              DESTINO:
            </div>
            <div className="p-2">{destino}</div>
          </div>

          <div className="grid grid-cols-6 border-t border-slate-900 text-sm">
            <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
              BALSA:
            </div>
            <div className="p-2 border-r border-slate-900">
              {selected.romano || selected.balsa || '-'}
            </div>
            <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
              TBL:
            </div>
            <div className="p-2 border-r border-slate-900">
              {selected.empurrador || '-'}
            </div>
            <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
              PESO
            </div>
            <div className="p-2 font-black text-right">{volume}</div>
          </div>

          <div className="grid grid-cols-12 border-t border-slate-900 text-sm font-black bg-slate-100">
            <div className="p-2 border-r border-slate-900 col-span-2">
              QTDE NF-e
            </div>
            <div className="p-2 border-r border-slate-900 col-span-2">LOAD</div>
            <div className="p-2 border-r border-slate-900 col-span-3">
              ORIGEM
            </div>
            <div className="p-2 border-r border-slate-900 col-span-3">
              DACTES
            </div>
            <div className="p-2 col-span-2 text-right">VOLUME</div>
          </div>
          <div className="grid grid-cols-12 border-t border-slate-900 text-sm min-h-28">
            <div className="p-2 border-r border-slate-900 col-span-2">
              {selected.qtdNfe || '-'}
            </div>
            <div className="p-2 border-r border-slate-900 col-span-2">
              {selected.controle || '-'}
            </div>
            <div className="p-2 border-r border-slate-900 col-span-3 whitespace-pre-line">
              {origem}
            </div>
            <div className="p-2 border-r border-slate-900 col-span-3 break-words">
              {getDactes(selected)}
            </div>
            <div className="p-2 col-span-2 text-right font-black">{volume}</div>
          </div>
        </div>

        <div className="mt-5 border border-slate-900">
          <div className="bg-[#007BAF] text-white font-black text-center py-2 uppercase">
            RELAÇÃO DE LACRES
          </div>
          <div className="grid grid-cols-6 border-t border-slate-900 text-sm">
            <div className="p-2 font-black border-r border-slate-900 bg-slate-50 col-span-2">
              RELAÇÃO DE LACRES
            </div>
            <div className="p-2 border-r border-slate-900 text-center">
              {lacres[0] || ''}
            </div>
            <div className="p-2 border-r border-slate-900 text-center">
              {lacres[1] || ''}
            </div>
            <div className="p-2 border-r border-slate-900 text-center">
              {lacres[2] || ''}
            </div>
            <div className="p-2 text-center font-black">NÚMERO MANIFESTO</div>
          </div>
          <div className="grid grid-cols-6 border-t border-slate-900 text-sm">
            <div className="p-2 col-span-2 border-r border-slate-900"></div>
            <div className="p-2 border-r border-slate-900 text-center">
              {lacres[3] || ''}
            </div>
            <div className="p-2 border-r border-slate-900 text-center">
              {lacres[4] || ''}
            </div>
            <div className="p-2 border-r border-slate-900 text-center">
              {lacres[5] || ''}
            </div>
            <div className="p-2 text-center">{selected.mdf || '-'}</div>
          </div>
          <div className="grid grid-cols-6 border-t border-slate-900 text-sm">
            <div className="p-2 font-black bg-slate-50 border-r border-slate-900">
              EXECUTOR:
            </div>
            <div className="p-2 col-span-5">{executor}</div>
          </div>
          <div className="grid grid-cols-6 border-t border-slate-900 text-sm min-h-12">
            <div className="p-2 font-black bg-slate-50 border-r border-slate-900">
              RECEBEDOR
            </div>
            <div className="p-2 col-span-5"></div>
          </div>
        </div>

        <div className="mt-5 border border-slate-900">
          <div className="bg-[#007BAF] text-white font-black text-center py-2 uppercase">
            CÓPIAS DACTES E MDFE
          </div>
          <CopiaLinha
            produto={selected.produto}
            origem="TBL - MIR"
            destino={destino}
            balsa={selected.romano || selected.balsa}
            tbl={selected.empurrador}
            volume={volume}
            executor={executor}
            exclusivo="EXCLUSIVAMENTE PARA DALMIR MENEZES"
          />
        </div>

        <div className="my-5 text-center text-slate-500 text-xs overflow-hidden">
          ________________________________________________________________________________________________________________________
        </div>

        <div className="border border-slate-900">
          <div className="bg-[#007BAF] text-white font-black text-center py-2 uppercase">
            CÓPIAS AFRMM
          </div>
          <CopiaLinha
            produto={selected.produto}
            origem="TBL - MIR"
            destino="SANTARÉM-PA"
            balsa={selected.romano || selected.balsa}
            tbl={selected.empurrador}
            volume={volume}
            executor={executor}
            exclusivo="EXCLUSIVAMENTE PARA SIDIOILSON MOTA PINTO"
          />
        </div>

        <div className="mt-4 text-xs text-slate-500 print:hidden">
          Comboio {currentComboio} · Formação {formacao} · Total do comboio:{' '}
          {formatWeight(metrics.total)}
        </div>
      </div>
    </Card>
  );
}

function CopiaLinha({
  produto,
  origem,
  destino,
  balsa,
  tbl,
  volume,
  executor,
  exclusivo,
}) {
  return (
    <>
      <div className="grid grid-cols-6 border-t border-slate-900 text-sm">
        <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
          PRODUTO:
        </div>
        <div className="p-2 border-r border-slate-900 col-span-2">
          {produto || '-'}
        </div>
        <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
          BALSA:
        </div>
        <div className="p-2 col-span-2">{balsa || '-'}</div>
      </div>
      <div className="grid grid-cols-6 border-t border-slate-900 text-sm">
        <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
          ORIGEM:
        </div>
        <div className="p-2 border-r border-slate-900 col-span-2">
          {origem || '-'}
        </div>
        <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
          E/M TBL:
        </div>
        <div className="p-2 col-span-2">{tbl || '-'}</div>
      </div>
      <div className="grid grid-cols-6 border-t border-slate-900 text-sm">
        <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
          DESTINO:
        </div>
        <div className="p-2 border-r border-slate-900 col-span-2">
          {destino || '-'}
        </div>
        <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
          VOLUME:
        </div>
        <div className="p-2 col-span-2 text-right font-black">
          {volume || '-'}
        </div>
      </div>
      <div className="grid grid-cols-6 border-t border-slate-900 text-sm">
        <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
          EXECUTOR:
        </div>
        <div className="p-2 border-r border-slate-900 col-span-2">
          {executor || ''}
        </div>
        <div className="p-2 col-span-3 font-black text-center">{exclusivo}</div>
      </div>
      <div className="grid grid-cols-6 border-t border-slate-900 text-sm min-h-12">
        <div className="p-2 font-black border-r border-slate-900 bg-slate-50">
          RECEBEDOR:
        </div>
        <div className="p-2 col-span-5"></div>
      </div>
    </>
  );
}

function PacoteComboio({ rows, metrics, currentComboio }) {
  const first = rows[0] || {};
  const formacao = first.formacaoComboio || inferFormacao(rows.length || 25);
  const clientesDoComboio = Array.from(
    new Set(rows.map((r) => r.cliente).filter(Boolean))
  );
  const terminaisDoComboio = Array.from(
    new Set(rows.map((r) => r.terminal).filter(Boolean))
  );
  const faltantes = rows
    .map((row) => {
      const pendencias = [];
      if (!row.peso) pendencias.push('Peso');
      if (!row.nfs) pendencias.push('CT-e');
      if (!row.lacres) pendencias.push('Lacres');
      if (!row.origem) pendencias.push('Origem');
      if (row.statusBalsa !== 'FATURADA')
        pendencias.push(`Status ${row.statusBalsa || 'não informado'}`);
      return { row, pendencias };
    })
    .filter((item) => item.pendencias.length > 0);
  const pacotePronto = rows.length > 0 && faltantes.length === 0;
  const porCliente = groupRowsByCliente(rows);

  return (
    <div className="space-y-6">
      <Card className="p-6 print:shadow-none print:border-none">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold">
              Pacote Completo do Comboio {currentComboio}
            </h2>
            <p className="text-sm text-slate-500">
              Nova opção para imprimir ou conferir em sequência: capa geral,
              resumo, checklist, lacres, malote e relação por balsa.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <span
              className={`rounded-xl px-4 py-3 text-sm font-black ${
                pacotePronto
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-50 text-amber-700'
              }`}
            >
              {pacotePronto
                ? 'Pacote pronto'
                : `${faltantes.length} pendência(s)`}
            </span>
            <button
              onClick={() => printDocument()}
              className="rounded-xl bg-[#007BAF] px-5 py-3 text-sm font-bold text-white flex items-center gap-2"
            >
              <Printer size={16} />
              Imprimir pacote
            </button>
          </div>
        </div>
      </Card>

      <Card className="p-10 bg-white max-w-6xl mx-auto print:shadow-none print:border-none print:max-w-none">
        <div className="text-center border-b pb-6">
          <div className="text-sm uppercase tracking-[0.25em] text-slate-500">
            Transportes Bertolini Ltda
          </div>
          <h1 className="mt-2 text-3xl font-black uppercase">
            Pacote Completo do Comboio
          </h1>
          <p className="mt-1 text-slate-500">
            Comboio {currentComboio} · Empurrador {first.empurrador || '-'} ·
            Formação {formacao} barcaças
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
          <div className="rounded-2xl border p-4">
            <b>Comboio</b>
            <br />
            {currentComboio}
          </div>
          <div className="rounded-2xl border p-4">
            <b>Balsas lançadas</b>
            <br />
            {rows.length}
          </div>
          <div className="rounded-2xl border p-4">
            <b>Peso total</b>
            <br />
            {formatWeight(metrics.total)}
          </div>
          <div className="rounded-2xl border p-4">
            <b>Qtde NF-e</b>
            <br />
            {metrics.nfe}
          </div>
          <div className="rounded-2xl border p-4">
            <b>Clientes</b>
            <br />
            {clientesDoComboio.join(' / ') || '-'}
          </div>
          <div className="rounded-2xl border p-4">
            <b>Terminais</b>
            <br />
            {terminaisDoComboio.join(' / ') || '-'}
          </div>
          <div className="rounded-2xl border p-4">
            <b>Vistoria</b>
            <br />
            {first.vistoria || '-'}
          </div>
          <div className="rounded-2xl border p-4">
            <b>Saída MIR</b>
            <br />
            {datetimeBR(first.saidaMir) || '-'}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border overflow-hidden">
          <div className="bg-[#007BAF] text-white px-4 py-3 font-black uppercase">
            Checklist de Conferência
          </div>
          <table className="w-full text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3 text-left">Item</th>
                <th className="p-3 text-left">Situação</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr>
                <td className="p-3">Todas as posições previstas ocupadas</td>
                <td className="p-3 font-bold">
                  {rows.length >= Number(formacao)
                    ? 'OK'
                    : `Faltam ${Number(formacao) - rows.length}`}
                </td>
              </tr>
              <tr>
                <td className="p-3">Todas as balsas faturadas</td>
                <td className="p-3 font-bold">
                  {rows.every((r) => r.statusBalsa === 'FATURADA') &&
                  rows.length
                    ? 'OK'
                    : 'Pendente'}
                </td>
              </tr>
              <tr>
                <td className="p-3">Todas possuem CT-e, origem e lacres</td>
                <td className="p-3 font-bold">
                  {faltantes.filter((x) =>
                    x.pendencias.some((p) =>
                      ['CT-e', 'Origem', 'Lacres'].includes(p)
                    )
                  ).length === 0
                    ? 'OK'
                    : 'Pendente'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {faltantes.length > 0 && (
          <div className="mt-8 rounded-2xl border border-amber-200 overflow-hidden print:break-after-page">
            <div className="bg-amber-50 px-4 py-3 font-black text-amber-800 uppercase">
              Pendências antes do fechamento
            </div>
            <table className="w-full text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-3 text-left">Seq.</th>
                  <th className="p-3 text-left">Balsa</th>
                  <th className="p-3 text-left">Cliente</th>
                  <th className="p-3 text-left">Pendência</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {faltantes.map(({ row, pendencias }) => (
                  <tr key={row.id}>
                    <td className="p-3">{row.seq}</td>
                    <td className="p-3 font-bold">
                      {row.romano || row.codigo}
                    </td>
                    <td className="p-3">{row.cliente}</td>
                    <td className="p-3">{pendencias.join(' / ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-8 rounded-2xl border overflow-hidden print:break-after-page">
          <div className="bg-[#007BAF] text-white px-4 py-3 font-black uppercase">
            Resumo por Cliente
          </div>
          <table className="w-full text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3 text-left">Cliente</th>
                <th className="p-3 text-center">Balsas</th>
                <th className="p-3 text-right">Peso</th>
                <th className="p-3 text-center">Qtde NF-e</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {porCliente.map((item) => (
                <tr key={item.cliente}>
                  <td className="p-3 font-bold">{item.cliente}</td>
                  <td className="p-3 text-center">{item.balsas}</td>
                  <td className="p-3 text-right">{formatWeight(item.peso)}</td>
                  <td className="p-3 text-center">{item.nfe}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 rounded-2xl border overflow-hidden print:break-after-page">
          <div className="bg-[#007BAF] text-white px-4 py-3 font-black uppercase">
            Relação Geral de Balsas, MDF e Lacres
          </div>
          <table className="w-full text-sm">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-3 text-left">Seq.</th>
                <th className="p-3 text-left">Balsa</th>
                <th className="p-3 text-left">Cliente</th>
                <th className="p-3 text-right">Peso</th>
                <th className="p-3 text-left">MDF</th>
                <th className="p-3 text-left">Lacres</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {rows
                .sort((a, b) => Number(a.seq) - Number(b.seq))
                .map((r) => (
                  <tr key={r.id}>
                    <td className="p-3">{r.seq}</td>
                    <td className="p-3 font-bold">{r.romano || r.codigo}</td>
                    <td className="p-3">{r.cliente}</td>
                    <td className="p-3 text-right">{formatWeight(r.peso)}</td>
                    <td className="p-3">{r.mdf || '-'}</td>
                    <td className="p-3">{r.lacres || '-'}</td>
                    <td className="p-3">{r.statusBalsa || '-'}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-16 text-center text-sm">
          <div className="border-t pt-3">Responsável pela conferência</div>
          <div className="border-t pt-3">Responsável pelo recebimento</div>
        </div>
      </Card>
    </div>
  );
}

function UtilEditor({ title, value, onChange, onSave, onReset }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center justify-between gap-3">
        <h4 className="font-black text-slate-800">{title}</h4>
        <div className="flex gap-2">
          <button
            onClick={onSave}
            className="rounded-lg bg-[#007BAF] px-3 py-1.5 text-xs font-bold text-white"
          >
            Salvar
          </button>
          <button
            onClick={onReset}
            className="rounded-lg border px-3 py-1.5 text-xs font-bold hover:bg-white"
          >
            Restaurar
          </button>
        </div>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={6}
        className="mt-3 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#007BAF] focus:ring-4 focus:ring-cyan-100"
      />
    </div>
  );
}

function Usuarios({ user, setUser, usuarios, setUsuarios }) {
  const [novoUsuario, setNovoUsuario] = useState({
    matricula: '',
    nome: '',
    email: '',
    ativo: true,
  });
  const [mostrarInativos, setMostrarInativos] = useState(false);
  const [utilDrafts, setUtilDrafts] = useState(() => ({
    clientes: clientes.join(String.fromCharCode(10)),
    terminais: terminais.join(String.fromCharCode(10)),
    produtos: produtos.join(String.fromCharCode(10)),
    destinos: destinos.join(String.fromCharCode(10)),
    origens: origens.join(String.fromCharCode(10)),
    statusComboio: statusComboio.join(String.fromCharCode(10)),
    formacoesComboio: formacoesComboio.join(String.fromCharCode(10)),
    statusBalsaOptions: statusBalsaOptions.join(String.fromCharCode(10)),
    balsasCadastro: balsasCadastro.join(String.fromCharCode(10)),
    empurradoresCadastro: empurradoresCadastro.join(String.fromCharCode(10)),
  }));
  const [utilMsg, setUtilMsg] = useState('');
  const usuariosVisiveis = usuarios.filter(
    (u) => mostrarInativos || u.ativo !== false
  );

  function addUsuario() {
    const matricula = String(novoUsuario.matricula || '').trim();
    const nome = String(novoUsuario.nome || '').trim();
    const email = String(novoUsuario.email || '').trim();
    if (!matricula || !nome) {
      alert('Informe pelo menos matrícula e nome do usuário.');
      return;
    }
    const exists = usuarios.some(
      (u) => String(u.matricula).trim() === matricula
    );
    if (exists) {
      alert('Já existe um usuário com essa matrícula.');
      return;
    }
    setUsuarios((old) => [...old, { matricula, nome, email, ativo: true }]);
    setNovoUsuario({ matricula: '', nome: '', email: '', ativo: true });
  }

  function toggleUsuario(matricula, ativo) {
    setUsuarios((old) =>
      old.map((u) =>
        String(u.matricula) === String(matricula) ? { ...u, ativo } : u
      )
    );
  }

  function selecionarUsuario(usuarioSelecionado) {
    if (usuarioSelecionado.ativo === false) return;
    setUser({
      matricula: usuarioSelecionado.matricula,
      nome: usuarioSelecionado.nome,
      primeiroNome:
        String(usuarioSelecionado.nome || '').split(' ')[0] ||
        usuarioSelecionado.nome,
    });
  }

  function parseUtilList(value) {
    return String(value || '')
      .split(new RegExp(String.fromCharCode(10) + '|;'))
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function saveUtilList(key, storageKey) {
    const list = parseUtilList(utilDrafts[key]);
    if (!list.length) {
      alert('A lista não pode ficar vazia.');
      return;
    }
    localStorage.setItem(storageKey, JSON.stringify(list));
    if (key === 'clientes') clientes = list;
    if (key === 'terminais') terminais = list;
    if (key === 'produtos') produtos = list;
    if (key === 'destinos') destinos = list;
    if (key === 'origens') origens = list;
    if (key === 'statusComboio') statusComboio = list;
    if (key === 'formacoesComboio') formacoesComboio = list;
    if (key === 'statusBalsaOptions') statusBalsaOptions = list;
    if (key === 'balsasCadastro') balsasCadastro = list;
    if (key === 'empurradoresCadastro') empurradoresCadastro = list;
    setUtilMsg(
      `Lista salva: ${key}. Ao abrir outra tela, os campos já usarão a nova lista.`
    );
  }

  function resetUtilList(key, storageKey, fallback) {
    localStorage.removeItem(storageKey);
    if (key === 'clientes') clientes = fallback;
    if (key === 'terminais') terminais = fallback;
    if (key === 'produtos') produtos = fallback;
    if (key === 'destinos') destinos = fallback;
    if (key === 'origens') origens = fallback;
    if (key === 'statusComboio') statusComboio = fallback;
    if (key === 'formacoesComboio') formacoesComboio = fallback;
    if (key === 'statusBalsaOptions') statusBalsaOptions = fallback;
    if (key === 'balsasCadastro') balsasCadastro = fallback;
    if (key === 'empurradoresCadastro') empurradoresCadastro = fallback;
    setUtilDrafts((old) => ({
      ...old,
      [key]: fallback.join(String.fromCharCode(10)),
    }));
    setUtilMsg(`Lista restaurada: ${key}.`);
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-xl font-bold">Usuários</h2>
        <p className="text-sm text-slate-500">
          Cadastro base para login, identificação do faturista e permissões
          futuras.
        </p>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Matrícula ativa"
            value={user.matricula}
            onChange={(v) => setUser({ ...user, matricula: v })}
          />
          <Input
            label="Nome ativo"
            value={user.nome}
            onChange={(v) =>
              setUser({ ...user, nome: v, primeiroNome: v.split(' ')[0] || v })
            }
          />
          <Input
            label="Primeiro nome"
            value={user.primeiroNome}
            onChange={(v) => setUser({ ...user, primeiroNome: v })}
          />
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-bold">Criar novo usuário</h3>
        <p className="text-sm text-slate-500">
          Usuários criados ficam salvos no banco local do sistema. Ao inativar,
          permanecem no banco, mas saem da lista principal.
        </p>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-4 gap-4">
          <Input
            label="Matrícula"
            value={novoUsuario.matricula}
            onChange={(v) => setNovoUsuario({ ...novoUsuario, matricula: v })}
            placeholder="Ex.: 505.20"
          />
          <Input
            label="Nome completo"
            value={novoUsuario.nome}
            onChange={(v) => setNovoUsuario({ ...novoUsuario, nome: v })}
            placeholder="Nome do usuário"
          />
          <Input
            label="E-mail"
            value={novoUsuario.email}
            onChange={(v) => setNovoUsuario({ ...novoUsuario, email: v })}
            placeholder="email@tbl.com.br"
          />
          <div className="flex items-end">
            <button
              onClick={addUsuario}
              className="w-full rounded-xl bg-[#007BAF] px-5 py-3 text-sm font-bold text-white flex items-center justify-center gap-2"
            >
              <Plus size={16} />
              Criar usuário
            </button>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="mb-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold">Cadastro de usuários</h3>
            <p className="text-sm text-slate-500">
              Usuários ativos aparecem na lista principal. Inativos ficam
              preservados no banco.
            </p>
          </div>
          <button
            onClick={() => setMostrarInativos((old) => !old)}
            className="rounded-xl border px-4 py-2 text-sm font-bold hover:bg-slate-50"
          >
            {mostrarInativos ? 'Ocultar inativos' : 'Mostrar inativos'}
          </button>
        </div>
        <div className="overflow-hidden rounded-2xl border">
          <table className="w-full text-sm">
            <thead className="bg-[#007BAF] text-white">
              <tr>
                <th className="p-3 text-left">Ações</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Matrícula</th>
                <th className="p-3 text-left">Nome completo</th>
                <th className="p-3 text-left">Primeiro nome</th>
                <th className="p-3 text-left">E-mail</th>
              </tr>
            </thead>
            <tbody className="divide-y bg-white">
              {usuariosVisiveis.map((u) => (
                <tr
                  key={u.matricula}
                  className={
                    u.ativo === false
                      ? 'bg-slate-50 text-slate-400'
                      : 'hover:bg-cyan-50/40'
                  }
                >
                  <td className="p-3 whitespace-nowrap">
                    <div className="flex gap-2">
                      <button
                        disabled={u.ativo === false}
                        onClick={() => selecionarUsuario(u)}
                        className="rounded-lg border px-2 py-1 text-xs font-bold hover:bg-white disabled:opacity-40"
                      >
                        Usar
                      </button>
                      {u.ativo === false ? (
                        <button
                          onClick={() => toggleUsuario(u.matricula, true)}
                          className="rounded-lg border border-emerald-200 px-2 py-1 text-xs font-bold text-emerald-700 hover:bg-emerald-50"
                        >
                          Reativar
                        </button>
                      ) : (
                        <button
                          onClick={() => toggleUsuario(u.matricula, false)}
                          className="rounded-lg border border-red-200 px-2 py-1 text-xs font-bold text-red-600 hover:bg-red-50"
                        >
                          Inativar
                        </button>
                      )}
                    </div>
                  </td>
                  <td className="p-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-bold ${
                        u.ativo === false
                          ? 'bg-slate-100 text-slate-500'
                          : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {u.ativo === false ? 'INATIVO' : 'ATIVO'}
                    </span>
                  </td>
                  <td className="p-3">{u.matricula}</td>
                  <td className="p-3 font-semibold">{u.nome}</td>
                  <td className="p-3">{String(u.nome || '').split(' ')[0]}</td>
                  <td className="p-3">{u.email || '-'}</td>
                </tr>
              ))}
              {usuariosVisiveis.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-500">
                    Nenhum usuário para exibir.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-bold">Editar utilitários</h3>
        <p className="text-sm text-slate-500">
          Edite uma opção por linha. Também pode separar por ponto e vírgula. As
          listas ficam salvas no banco local e passam a alimentar os selects do
          sistema.
        </p>
        {utilMsg && (
          <div className="mt-4 rounded-2xl bg-emerald-50 p-3 text-sm font-bold text-emerald-700">
            {utilMsg}
          </div>
        )}
        <div className="mt-5 grid grid-cols-1 xl:grid-cols-2 gap-5">
          <UtilEditor
            title="Clientes"
            value={utilDrafts.clientes}
            onChange={(v) => setUtilDrafts({ ...utilDrafts, clientes: v })}
            onSave={() => saveUtilList('clientes', 'tbl_util_clientes')}
            onReset={() =>
              resetUtilList('clientes', 'tbl_util_clientes', [
                'ADM',
                'ADM MISTA',
                'ADM PARCIAL',
                'VITERRA',
                'VITERRA PARCIAL',
                'BUNGE',
                'BUNGE MISTA',
                'BUNGE PARCIAL',
                'CARGILL',
                'AMAGGI',
                'HIDROVIAS',
                'A DEFINIR',
              ])
            }
          />
          <UtilEditor
            title="Terminais"
            value={utilDrafts.terminais}
            onChange={(v) => setUtilDrafts({ ...utilDrafts, terminais: v })}
            onSave={() => saveUtilList('terminais', 'tbl_util_terminais')}
            onReset={() =>
              resetUtilList('terminais', 'tbl_util_terminais', [
                'F14',
                'F17',
                'F36',
                'MIRITITUBA',
              ])
            }
          />
          <UtilEditor
            title="Produtos"
            value={utilDrafts.produtos}
            onChange={(v) => setUtilDrafts({ ...utilDrafts, produtos: v })}
            onSave={() => saveUtilList('produtos', 'tbl_util_produtos')}
            onReset={() =>
              resetUtilList('produtos', 'tbl_util_produtos', [
                'MILHO',
                'SOJA',
                'FARELO',
                'A DEFINIR',
              ])
            }
          />
          <UtilEditor
            title="Destinos"
            value={utilDrafts.destinos}
            onChange={(v) => setUtilDrafts({ ...utilDrafts, destinos: v })}
            onSave={() => saveUtilList('destinos', 'tbl_util_destinos')}
            onReset={() =>
              resetUtilList('destinos', 'tbl_util_destinos', [
                'TGPM',
                'BAR',
                'STM',
                'CIANPORT',
                'ATEM',
                'CARGILL',
                'A DEFINIR',
              ])
            }
          />
          <UtilEditor
            title="Origens"
            value={utilDrafts.origens}
            onChange={(v) => setUtilDrafts({ ...utilDrafts, origens: v })}
            onSave={() => saveUtilList('origens', 'tbl_util_origens')}
            onReset={() =>
              resetUtilList('origens', 'tbl_util_origens', [
                'SORRISO/MT',
                'MATUPA/MT',
                'LUCAS DO RIO VERDE/MT',
                'TAPURAH/MT',
                'SINOP/MT',
                'BRASNORTE',
                'IPIRANGA DO NORTE/MT',
                'ALTA FLORESTA/MT',
                'PARAGOMINAS/PA',
              ])
            }
          />
          <UtilEditor
            title="Status do comboio"
            value={utilDrafts.statusComboio}
            onChange={(v) => setUtilDrafts({ ...utilDrafts, statusComboio: v })}
            onSave={() =>
              saveUtilList('statusComboio', 'tbl_util_statusComboio')
            }
            onReset={() =>
              resetUtilList('statusComboio', 'tbl_util_statusComboio', [
                'ATUAL',
                'EM ANDAMENTO',
                'FECHADO',
                'ARQUIVADO',
              ])
            }
          />
          <UtilEditor
            title="Formações do comboio"
            value={utilDrafts.formacoesComboio}
            onChange={(v) =>
              setUtilDrafts({ ...utilDrafts, formacoesComboio: v })
            }
            onSave={() =>
              saveUtilList('formacoesComboio', 'tbl_util_formacoesComboio')
            }
            onReset={() =>
              resetUtilList('formacoesComboio', 'tbl_util_formacoesComboio', [
                '6',
                '9',
                '12',
                '20',
                '25',
              ])
            }
          />
          <UtilEditor
            title="Status da balsa"
            value={utilDrafts.statusBalsaOptions}
            onChange={(v) =>
              setUtilDrafts({ ...utilDrafts, statusBalsaOptions: v })
            }
            onSave={() =>
              saveUtilList('statusBalsaOptions', 'tbl_util_statusBalsaOptions')
            }
            onReset={() =>
              resetUtilList(
                'statusBalsaOptions',
                'tbl_util_statusBalsaOptions',
                [
                  'VAZIA',
                  'NOMEADA',
                  'EM CARREGAMENTO',
                  'CARREGADA',
                  'AGUARDANDO FATURAMENTO',
                  'FATURADA',
                  'PENDENTE',
                  'CANCELADA',
                ]
              )
            }
          />
          <UtilEditor
            title="Cadastro de balsas"
            value={utilDrafts.balsasCadastro}
            onChange={(v) =>
              setUtilDrafts({ ...utilDrafts, balsasCadastro: v })
            }
            onSave={() => saveUtilList('balsasCadastro', 'tbl_util_balsas')}
            onReset={() =>
              resetUtilList('balsasCadastro', 'tbl_util_balsas', [
                'TBL 515 | DXV | B336 | RACKED',
                'TBL 315 | CCCXV | B268 | RACKED',
                'BH 021 | BH021 | B186 | RACKED',
                'TBL 657 | DCLVII | B854 | BOX',
                'TBL 267 | CCLXVII | 7238 | BOX',
                'TBL 411 | CDXI | B848 | RACKED',
                'TBL 711 | DCCXI | P005 | BOX',
              ])
            }
          />
          <UtilEditor
            title="Cadastro de empurradores"
            value={utilDrafts.empurradoresCadastro}
            onChange={(v) =>
              setUtilDrafts({ ...utilDrafts, empurradoresCadastro: v })
            }
            onSave={() =>
              saveUtilList('empurradoresCadastro', 'tbl_util_empurradores')
            }
            onReset={() =>
              resetUtilList('empurradoresCadastro', 'tbl_util_empurradores', [
                'A DEFINIR | NIR | A DEFINIR',
                '42 | XLII | 0549',
                '48 | XLVIII | 0569',
                '50 | L | 0659',
                '56 | LVI | 0679',
                '58 | LVIII | 0689',
                '64 | LXIV | 0769',
                '100 | C | 6489',
                '102 | CII | 6529',
                '104 | CIV | 6869',
                '106 | CVI | 6889',
                '114 | CXIV | 4199',
                '116 | CXVI | 5709',
                '122 | CXXII | 7019',
                '126 | CXXVI | 7039',
                '126 | CXXVI | 4365',
                '128 | CXXVIII | 7049',
                '130 | CXXX | 7059',
                '132 | CXXXII | 7069',
                '136 | CXXXVI | 7109',
                '138 | CXXXVIII | 7119',
                '142 | CXLII | 7130',
                '144 | CXLIV | 7149',
                '146 | CXLVI | 7159',
                '148 | CXLVIII | 7169',
                '150 | CL | 7179',
              ])
            }
          />
        </div>
      </Card>
    </div>
  );
}

export default function SistemaFaturamentoWeb() {
  return <AppShell />;
}
