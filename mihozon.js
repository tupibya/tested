let isFormDirty = false; // 変更があったかどうかのフラグ

// input要素に変更があったらフラグをtrueにする
document.querySelector('input').addEventListener('input', function () {
  isFormDirty = true;
});

// 送信ボタンを押した時は警告を出さないようにする
document.querySelector('form')?.addEventListener('submit', function () {
  isFormDirty = false;
});

// タブを閉じる時の処理
window.addEventListener('beforeunload', function (event) {
  if (isFormDirty) {
    event.preventDefault();
    event.returnValue = '';
  }
});
