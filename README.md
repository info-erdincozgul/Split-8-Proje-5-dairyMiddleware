# Şükran Günlüğü
## Proje Hakkında
Bu proje, bir şükran günlüğü uygulamasıdır. Kullanıcılar, minnettar oldukları şeyleri not alabilir, bu notları listeleyebilir ve silebilirler. Uygulama, durum yönetimi için Redux ve Redux Thunk middleware'i kullanarak asenkron API çağrılarını yönetir. Veri kalıcılığı için tarayıcının localStorage'ı kullanılırken, API etkileşimi axios ile sağlanır ve kullanıcı deneyimi React Toastify ile zenginleştirilir.
## Başlıca Özellikler:
* Merkezi Durum Yönetimi (Redux & Redux Thunk): Redux store, tüm uygulama verilerini (notlar) tek bir merkezde tutar. Redux Thunk ile not ekleme, silme ve notları çekme gibi asenkron API çağrıları yönetilir.
* API Entegrasyonu (axios): Uygulama, notları yönetmek için harici bir API'ye istekler gönderir. Bu istekler axios kütüphanesi ile gerçekleştirilir.
* Veri Kalıcılığı (localStorage): Reducer, her durum değişikliğinde veriyi localStorage'a kaydeder ve uygulama ilk yüklendiğinde localStorage'dan notları çeker. Bu, notların tarayıcı kapatıldığında bile korunmasını sağlar.
* Kullanıcı Deneyimi (React Toastify): Kullanıcı not eklediğinde veya sildiğinde başarılı bir bildirim göstermek için React Toastify kütüphanesi kullanılır.
* Not Yönetimi:
    * PostList.jsx: API'den tüm notları çeker ve Post bileşenlerini kullanarak listeler.
    * Post.jsx: Her bir notu gösterir ve notu silmek için bir buton içerir. Notu silme işlemi notSilAPI aksiyonu ile gerçekleştirilir.
    * PostForm.jsx: Yeni not eklemek için bir form sağlar ve notEkleAPI aksiyonu ile notu API'ye gönderir.
## Proje Yapısı
* src/:
    * App.jsx: Uygulamanın ana bileşeni; React Router yönlendirme mantığını, ToastContainer'ı ve ana sayfa açıklamasını içerir.
    * components/: Uygulamanın farklı bölümlerini oluşturan React bileşenleri yer alır.
    * store/: Redux durum yönetimini organize eden dizindir.
        * actions/index.js: Notları ekleme, silme ve alma gibi işlemler için Redux aksiyonlarını ve asenkron API çağrılarını tanımlar.
        * reducers/index.js: Notların durumunu yöneten ve localStorage ile etkileşimde bulunan reducer'ı içerir.
        * store.js: Redux store'u oluşturur ve Redux Thunk middleware'ini uygular.
## Nasıl Çalıştırılır?
Bu projeyi yerel ortamınızda çalıştırmak için Node.js ve npm'in kurulu olması gerekir.
1. Gerekli Paketleri Yükleyin:
```
Bash
npm install
```
2. Uygulamayı Başlatın:
```
Bash
npm run dev
```
3. Tarayıcıda Görüntüleyin: Komut çalıştıktan sonra, projeniz genellikle http://localhost:5173/ adresinde otomatik olarak açılır.
## Kazanımlar
Bu projeyi inceleyerek veya üzerinde çalışarak aşağıdaki konularda deneyim kazanabilirsiniz:
* Redux ve Redux Thunk: Asenkron API çağrılarını Redux ile nasıl yöneteceğinizi ve Redux Thunk middleware'inin bu süreçteki rolünü öğrenirsiniz.
* API Entegrasyonu (axios): Gerçek bir API'ye GET, POST ve DELETE istekleri gönderme pratiği kazanırsınız.
* Veri Kalıcılığı (localStorage): Tarayıcının yerel depolama alanını kullanarak veriyi kalıcı hale getirme ve uygulama yeniden başlatıldığında bu veriyi kullanma tekniğini öğrenirsiniz.
* Kullanıcı Geri Bildirimi (React Toastify): Kullanıcılara işlemler hakkında görsel geri bildirim sağlamak için React Toastify kütüphanesini nasıl kullanacağınızı anlarsınız.
* Modüler Kod Yapısı: Aksiyonları, reducer'ları ve bileşenleri ayrı dosyalarda tutarak daha düzenli ve sürdürülebilir bir proje yapısı oluşturma becerisi kazanırsınız.