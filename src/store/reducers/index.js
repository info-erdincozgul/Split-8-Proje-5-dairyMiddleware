import { NOTLARI_AL, NOT_EKLE, NOT_SIL } from '../actions';

const s10chLocalStorageKey = 's10d5';

const baslangicDegerleri = {
  notlar: [],
};

function localStorageStateYaz(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function localStorageStateOku(key) {
  return JSON.parse(localStorage.getItem(key));
}

function baslangicNotlariniGetir(key) {
  const eskiNotlar = localStorage.getItem(key);

  if (eskiNotlar !== null) {
    return localStorageStateOku(key);
  } else {
    localStorageStateYaz(key, baslangicDegerleri);
    return baslangicDegerleri;
  }
}

export default function rootReducer(state = baslangicDegerleri, action) {
  switch (action.type) {
    case NOTLARI_AL:
      const notAl = {
        ...state,
        notlar: action.payload,
      };
      localStorageStateYaz(s10chLocalStorageKey, notAl);
      return notAl;

    case NOT_EKLE:
      const notEkle = {
        ...state,
        notlar: [...state.notlar, action.payload],
      };
      localStorageStateYaz(s10chLocalStorageKey, notEkle);
      return notEkle;

    case NOT_SIL:
      const notSil = {
        ...state,
        notlar: state.notlar.filter((not) => action.payload !== not.id),
      };
      localStorageStateYaz(s10chLocalStorageKey, notSil);
      return notSil;

    default:
      return state;
  }
}
