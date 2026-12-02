# Конспект Expo
**Expo** — это фреймворк React Native, упрощающий разработку приложений для Android и iOS. Фреймворк предоставляет маршрутизацию на основе файлов, стандартную библиотеку нативных модулей и многое другое.
### Системные требования
- Node.js (LTS )
- Поддерживаются macOS, Windows (Powershell и WSL 2 ) и Linux.
### Создание нового проекта
Для создания нового проекта выполните следующую команду:  
`npx create-expo-app@latest`
### Начнём с примера.
Вместо проекта по умолчанию вы можете начать с одного из примеров Expo. Это небольшие приложения, каждое из которых демонстрирует определенную функцию или интеграцию.

Чтобы просмотреть весь список и выбрать нужный пункт в интерактивном режиме введите следующую команду:  ttps://github.com/loningpop-spec/KISP_9_24_2_CivilevPavel_MD.git/» недоступно: Failed to connect to github.com port 443 after 21032 ms: В соединении отказано
user@smenifamiliyou:~$ 
`npx create-expo-app@latest --example`  

Чтобы создать известный пример напрямую, передайте его имя:  
`npx create-expo-app@latest --example with-widgets`

### Настройте агента ИИ.
Новый проект включает файлы контекста проекта, которые считывают агенты ИИ: AGENTS.md , CLAUDE.md и .claude/settings.json . Claude Code и Codex также имеют официальный плагин Expo. С помощью одной команды вы можете установить Expo Skills и зарегистрировать сервер Expo Model Context Protocol (MCP):  
`claude plugin install expo@claude-plugins-official`

# Инструменты для разработки
При создании нового проекта в Expo знание следующих важных инструментов и веб-сайтов может помочь вам в процессе разработки приложения

### Expo CLI
**Expo CLI** — это инструмент разработки, который устанавливается автоматически вместе с expoпакетом при создании нового проекта. Вы можете использовать его, задействовав `npx` (сервис запуска пакетов Node.js).  
Он разработан, чтобы помочь вам быстрее продвигаться на этапе разработки приложения. Например, ваше первое взаимодействие с Expo CLI — это запуск сервера разработки с помощью команды: `npx expo start`  
Ниже приведён список распространённых команд, которые вы будете использовать с Expo CLI при разработке своего приложения:

|Командование|Описание|
|-|-
|`npx expo start`|Запускает сервер разработки (независимо от того, используете ли вы сборку для разработки или Expo Go).|
|`npx expo prebuild`|Создает собственные каталоги Android и iOS с помощью Prebuild.|
|`npx expo run:android`|Компилирует локальное нативное Android-приложение.|
|`npx expo run:ios`|Компилирует локальное нативное iOS-приложение.|
|`npx expo install package-name`|Используется для установки новой библиотеки или проверки и обновления определенных библиотек в вашем проекте путем добавления `--fix` соответствующей опции к этой команде.|
|`npx expo lint`|Настройка и конфигурирование ESLint. Если ESLint уже настроен, эта команда проверит файлы вашего проекта.|

Вкратце, Expo CLI позволяет разрабатывать, компилировать, запускать приложения и многое другое.

### EAS CLI
EAS CLI используется для входа в вашу учетную запись Expo и компиляции вашего приложения с помощью различных сервисов EAS, таких как Build, Update или Submit. Вы также можете использовать этот инструмент для:

- Опубликуйте свое приложение в магазинах приложений.
- Создайте сборку для разработки, предварительного просмотра или продакшена вашего приложения.
- Создавайте обновления по беспроводной сети (OTA).
- Управляйте учетными данными приложения.
- Создайте специальный профиль подготовки для устройства iOS.  

Для использования EAS CLI необходимо установить его глобально на локальном компьютере, выполнив команду:  
`npm install --global eas-cli`  
Вы можете использовать `eas --help` команду `npm install` в окне терминала, чтобы узнать больше о доступных командах.

### Экспо Доктор
**Expo Doctor**  — это инструмент командной строки, используемый для диагностики проблем в вашем проекте Expo. Чтобы использовать его, выполните следующую команду в корневом каталоге вашего проекта:  
`npx expo-doctor`

Если Expo Doctor обнаружит проблему, он предоставит описание проблемы, а также рекомендации по ее устранению или информацию о том, где найти помощь.  
По умолчанию Expo Doctor проверяет пакеты вашего проекта на соответствие каталогу React Native и проверяет, правильно ли синхронизированы свойства конфигурации приложения, если существуют каталоги нативных приложений.

### Орбита
**Orbit** — это приложение для macOS, Windows и Linux, которое позволяет:
- Устанавливайте и запускайте сборки из EAS на физических устройствах и эмуляторах.
- Устанавливайте и запускайте обновления через EAS на эмуляторах Android или симуляторах iOS.
- Запускайте проекты Snack на эмуляторах Android или симуляторах iOS.
- Используйте локальные файлы для установки и запуска приложений. Orbit поддерживает любые приложения с цифровой подписью в формате .apk для Android , совместимые с симулятором iOS приложения в формате .app или приложения, подписанные по умолчанию.
- Список закрепленных проектов можно посмотреть на панели управления EAS.   

Вы можете скачать Orbit с помощью Homebrew для macOS или напрямую из репозитория GitHub.  
`brew install expo-orbit`

### Expo Tools для VS Code
**Expo Tools** — это расширение для VS Code, улучшающее процесс разработки при работе с файлами конфигурации приложения. Оно предоставляет такие функции, как автозаполнение и IntelliSense для файлов конфигурации приложения, EAS, магазина приложений и модулей Expo.  
Вы также можете использовать его для отладки вашего приложения с помощью встроенного отладчика VS Code, чтобы устанавливать точки останова, проверять переменные, выполнять код через консоль отладки и многое другое.
### Тестирование прототипов с помощью Snack и Expo Go.
#### Snack
**Snack** — это среда разработки, работающая в браузере и похожая на Expo Go. Это отличный способ делиться фрагментами кода и экспериментировать с React Native, не загружая никаких инструментов на свой компьютер.
#### Expo Go
**Expo Go** — это бесплатная, открытая платформа для студентов и учащихся, позволяющая им попробовать React Native. Она работает с Android и iOS. 

### CLI
**CLI** — это автономный инструмент, который загружает исполняемый файл Expo Go для платформы и конкретной версии SDK или выводит его URL-адрес для загрузки. Укажите версию SDK `expo-go` , чтобы зафиксировать конкретный релиз, или опустите её для последнего релиза, а также укажите платформу для загрузки нужного исполняемого файла.

Модаль представляет контент над остальной частью приложения. В общем, модаль используются, чтобы привлечь внимание пользователя к критической информации или направить их на принятие мер. Нижний лист - это тип модала, который скользит вверх от нижней части экрана.
# 1. Создание первого приложения (Create your first app)

### Требования
- Expo Go на физическом устройстве (на iOS ещё нужен бесплатный Expo-аккаунт, вход в него и в Expo CLI, и в Expo Go);
- Node.js (LTS);
- редактор кода (например, VS Code);
- терминал (macOS, Linux или Windows с PowerShell и WSL2);
- знакомство с TypeScript и React.

### Шаги

1. **Создать проект:**
   ```sh
   npx create-expo-app@latest StickerSmash
   # выбрать: Latest (SDK 58)
   cd StickerSmash
   ```
   Шаблон по умолчанию включает пакет `expo`, Expo CLI, Expo Router (tab-навигация), Expo UI, настроенные платформы (Android, iOS, web) и TypeScript.

2. **Скачать ассеты** (zip по ссылке из туториала) и заменить файлы в `assets/images`.

3. **Очистить шаблон:**
   ```sh
   npm run reset-project
   ```
   Скрипт спросит, переносить ли старые файлы в папку `example` (Enter, чтобы перенести). Остаются `src/app/index.tsx` и `src/app/_layout.tsx`. Папку `example` можно удалить; повторно скрипт не запускается, так как сам переезжает в `example`.

4. **Запустить dev-сервер:**
   ```sh
   npx expo start
   ```
   - сканировать QR-код: на Android через Expo Go → Scan QR, на iOS обычной камерой;
   - нажать `w` в терминале, чтобы открыть веб-версию;
   - на iOS при ошибке входа: `npx expo login` и тот же аккаунт в Expo Go.

5. **Отредактировать `src/app/index.tsx`:**
   ```tsx
   import { Text, View, StyleSheet } from 'react-native';

   export default function Index() {
     return (
       <View style={styles.container}>
         <Text style={styles.text}>Home screen</Text>
       </View>
     );
   }

   const styles = StyleSheet.create({
     container: {
       flex: 1,
       backgroundColor: '#25292e',
       alignItems: 'center',
       justifyContent: 'center',
     },
     text: { color: '#fff' },
   });
   ```

### Важное
- Стили в React Native задаются JS-объектами (не CSS), но свойства похожи на веб.
- Форматы цветов те же, что на вебе: hex, `rgba`, `hsl`, именованные.
- Изменения применяются сразу (Fast Refresh).
- **Иконка шестерёнки** (Tools button) — плавающая кнопка для Developer menu, только в разработке. Скрыть: открыть Developer menu (встряхнуть устройство или нажать `m` в терминале) → отключить Tools button.

---

## 2. Навигация (Add navigation)

### Основы Expo Router (file-based routing)
- **Папка `app`** (`src/app`): содержит только маршруты и layouts. Каждый файл = экран в приложении и страница на вебе.
- **Root layout:** `src/app/_layout.tsx`, общий UI (заголовки, таб-бары).
- **`index.tsx`** совпадает с родительской папкой и не добавляет сегмент пути (`src/app/index.tsx` → `/`).
- Файл маршрута экспортирует React-компонент по умолчанию (`.js`, `.jsx`, `.ts`, `.tsx`).
- Структура навигации едина для Android, iOS и web.

### Добавление экрана в стек
Файл `src/app/about.tsx` создаёт маршрут `/about`. Регистрация и заголовки в root layout:

```tsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Home' }} />
      <Stack.Screen name="about" options={{ title: 'About' }} />
    </Stack>
  );
}
```

**Stack** — основа навигации между экранами: на Android новый экран выезжает поверх текущего, на iOS справа.

### Переход между экранами
Компонент `Link` из `expo-router` с пропом `href` (принимает те же props, что и `<Text>`):

```tsx
import { Link } from 'expo-router';

<Link href="/about" style={styles.button}>Go to About screen</Link>
```

### Маршрут not-found
Файл `src/app/+not-found.tsx` заменяет стандартный экран для несуществующих маршрутов. Заголовок задаётся через `<Stack.Screen options={{ title: 'Oops! Not Found' }} />`, возврат домой через `<Link href="/">`. Проверить на вебе: `http://localhost:8081/123`.

### Нижние табы
1. Создать папку `src/app/(tabs)`: скобки в имени — группа маршрутов, которая не добавляет сегмент в URL.
2. Добавить `(tabs)/_layout.tsx` — layout табов, отдельный от root layout.
3. Перенести `index.tsx` и `about.tsx` в `(tabs)`.

Итоговая структура:

```
src/app/
  _layout.tsx        # Root layout (Stack)
  +not-found.tsx     # любой 404
  (tabs)/
    _layout.tsx      # Tab layout
    index.tsx        # /
    about.tsx        # /about
```

Root layout: `(tabs)` без заголовка, чтобы `+not-found` отображался поверх вложенных навигаторов:

```tsx
<Stack>
  <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
</Stack>
```

Tab layout через **NativeTabs** (нативный таб-бар на Android и iOS):

```tsx
import { NativeTabs } from 'expo-router/native-tabs';

export default function TabLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="about">
        <NativeTabs.Trigger.Label>About</NativeTabs.Trigger.Label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
```

Нюансы: native tabs не добавляют header; на вебе табы отображаются списком подписей вверху страницы. Ошибка гидрации в консоли браузера — известная проблема Expo Router с server rendering ([expo/expo#52249](https://github.com/expo/expo/issues/52249)), на работу табов не влияет.

### Внешний вид таб-бара

```tsx
<NativeTabs
  tintColor="#ffd33d"
  backgroundColor="#25292e"
  indicatorColor="rgba(255, 211, 61, 0.2)"
  rippleColor="rgba(255, 211, 61, 0.3)"
>
  <NativeTabs.Trigger name="index">
    <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
    <NativeTabs.Trigger.Icon
      sf={{ default: 'house', selected: 'house.fill' }}
      md="home"
    />
  </NativeTabs.Trigger>
  <NativeTabs.Trigger name="about">
    <NativeTabs.Trigger.Label>About</NativeTabs.Trigger.Label>
    <NativeTabs.Trigger.Icon
      sf={{ default: 'info.circle', selected: 'info.circle.fill' }}
      md="info"
    />
  </NativeTabs.Trigger>
</NativeTabs>
```

| Prop | Что делает |
|------|-----------|
| `Icon` `md` | имя Material Symbols (Android) |
| `Icon` `sf` | имя SF Symbols (iOS); объект `default` / `selected` для неактивного и активного состояния |
| `tintColor` | цвет иконки и подписи активного таба |
| `backgroundColor` | фон таб-бара (Android и web; на iOS 26+ не действует, там Liquid Glass) |
| `indicatorColor` | индикатор за активным табом (Android), фон активного таба (web) |
| `rippleColor` | эффект ряби при нажатии (Android) |

Иконки ставить отдельно не нужно: на Android их даёт `expo-symbols` из шаблона, на iOS SF Symbols встроены в систему, на вебе показываются только подписи.

---

# 5. Модальное окно 

**Цель:** выбор эмодзи через bottom sheet и показ выбранного эмодзи как стикера на картинке.

### Шаги

1. **Состояние `showAppOptions`** (boolean, по умолчанию `false`) — показывает/скрывает ряд кнопок опций после выбора фото. Ставится в `true` после `pickImageAsync()` или по кнопке «Use this photo».
2. **Кнопки опций** — ряд из трёх кнопок (`optionsRow`, `flexDirection: 'row'`):
   - `IconButton` Reset (сбрасывает `showAppOptions` в `false`);
   - `CircleButton` с «+» (открывает emoji picker);
   - `IconButton` Save (пока заглушка).
3. **`IconButton`** принимает props: `icon` (`{ android, ios, web }`), `label`, `onPress`.
   - Android: иконки `@expo/material-symbols/*.xml`
   - iOS: имена SF Symbols
   - Web: имена Material Symbols
4. **`EmojiPicker`** — обёртка над `BottomSheet` из `@expo/ui`:
   - props: `isVisible`, `onClose`, `children`;
   - `isPresented` ← `isVisible`, `onDismiss` ← `onClose`, `snapPoints={['half']}`, `containerColor`;
   - React Native views внутри оборачиваются в **`RNHostView`** (обратное `Host`: `Host` — нативное внутри RN, `RNHostView` — RN внутри нативного).
5. **Состояние `isModalVisible`**, функции `onAddSticker()` (→ `true`) и `onModalClose()` (→ `false`).
6. **`EmojiList`** — `FlatList` с `numColumns={3}` и `columnWrapperStyle`. Нажатие на эмодзи вызывает `onSelect(item)` и `onCloseModal()`.
7. **Состояние `pickedEmoji`** (`ImageSource | undefined`). Если оно задано, рендерится `EmojiSticker`.
8. **`EmojiSticker`** — props `imageSize`, `stickerSource` (пока позиционируется через `top: -350`, позже переделывается).

```tsx
<EmojiPicker isVisible={isModalVisible} onClose={onModalClose}>
  <EmojiList onSelect={setPickedEmoji} onCloseModal={onModalClose} />
</EmojiPicker>
```

---

## 6. Жесты
**Библиотеки:** `react-native-gesture-handler` (жесты), `react-native-reanimated` (анимации). Обе уже есть в шаблоне.

### Шаги

1. **`GestureHandlerRootView`** оборачивает `<Stack>` в `src/app/_layout.tsx`. Жесты работают только внутри него (по умолчанию `flex: 1`).
2. **Animated-компоненты:** `Animated.View` из Reanimated анимирует значения из `style`.
3. **Позиционирование стикера** относительно картинки:
   - `ImageViewer` и `EmojiSticker` оборачиваются общим `<View>`;
   - у стикера `position: 'absolute'`, `top: 0`, `left: 0`.
4. **Double tap** (увеличение/уменьшение):
   - `useSharedValue(imageSize)` → `scaleImage`; читать через `.get()`, писать через `.set()` (рекомендация при включённом React Compiler вместо `.value`);
   - `useTapGesture({ numberOfTaps: 2, onActivate })`;
   - `useAnimatedStyle` + `withSpring` для плавной (пружинной) анимации `width`/`height`;
   - `<GestureDetector gesture={...}>` оборачивает `Animated.View`.
5. **Pan** (перетаскивание):
   - `translateX`, `translateY` — shared values (старт `0`);
   - `usePanGesture({ onUpdate })`, где `event.changeX` / `event.changeY` — смещение с прошлого события;
   - `clamp(value, 0, IMAGE_SIZE - stickerSize)` держит стикер внутри картинки (картинка 320×440 по `image-viewer.tsx`);
   - в `doubleTap` позиция тоже клампится после смены размера;
   - `useSimultaneousGestures(drag, doubleTap)` — оба жеста одновременно;
   - `transform: [{ translateX }, { translateY }]` в `stickerStyle`;
   - `pointerEvents: 'none'` у `Image` — иначе на вебе браузер начинает свой drag и отменяет pan.

```tsx
const gesture = useSimultaneousGestures(drag, doubleTap);

<GestureDetector gesture={gesture}>
  <Animated.View style={[styles.sticker, stickerStyle]}>
    <Image source={stickerSource} style={styles.image} />
  </Animated.View>
</GestureDetector>
```

---

## Скриншот 

**Библиотеки:**
- `react-native-view-shot` — снимок `View` (`captureRef()`);
- `html2canvas-pro` — используется view-shot на вебе;
- `expo-media-library` — сохранение в галерею (только Android/iOS).

```sh
npx expo install react-native-view-shot html2canvas-pro expo-media-library
```

### Шаги

1. **Разрешения:** `usePermissions({ writeOnly: true })` (нужна только запись). Если `!permissionResponse?.granted`, в `useEffect` вызывается `requestPermission()`.
2. **Ref на нужный `View`:**
   ```tsx
   const imageRef = useRef<ComponentRef<typeof View>>(null);

   <View ref={imageRef} collapsable={false}>
     <ImageViewer ... />
     {pickedEmoji && <EmojiSticker ... />}
   </View>
   ```
   `collapsable={false}` — чтобы во view попали только фон и стикер.
3. **Сохранение на Android/iOS:**
   ```tsx
   const localUri = await captureRef(imageRef, { height: 440, quality: 1 });
   await Asset.create(localUri);
   ```
4. **Веб:** медиатеки нет, поэтому скачиваем файл. Ветвление по `Platform.OS === 'web'`:
   ```tsx
   const dataUrl = await captureRef(imageRef, {
     format: 'jpg',
     quality: 0.95,
     result: 'data-uri',
   });
   const link = document.createElement('a');
   link.download = 'sticker-smash.jpeg';
   link.href = dataUrl;
   link.click();
   ```

Другие библиотеки можно искать в [React Native Directory](https://reactnative.directory/).

---

## Конфигурация: status bar, иконка, splash screen

### Status bar

`expo-status-bar` уже установлен. В `src/app/_layout.tsx` внутри `GestureHandlerRootView` после `Stack`:

```tsx
import { StatusBar } from 'expo-status-bar';

<StatusBar style="light" />
```

`light` — светлые иконки и текст на тёмном фоне.

### Иконка приложения

- Файл: `assets/images/icon.png` (1024×1024), путь задаётся в `app.json` → `"icon"`.
- Platform-specific свойства приоритетнее `"icon"`:
  - Android: `android.adaptiveIcon` (`android-icon-foreground/background/monochrome.png`);
  - iOS: `ios.icon` (по умолчанию `assets/expo.icon`). Чтобы использовать свою `icon.png`, **удалите** блок `"ios": { "icon": "./assets/expo.icon" }` из `app.json`.
- В Expo Go иконка не отображается, она видна только в собранном приложении.
- При сборке для магазинов EAS сам сгенерирует оптимизированные иконки.

### Splash screen

Плагин `expo-splash-screen` уже настроен в `app.json`. Меняем цвет фона на цвет приложения:

```json
[
  "expo-splash-screen",
  {
    "backgroundColor": "#25292e",
    "image": "./assets/images/splash-icon.png",
    "imageWidth": 76
  }
]
```

Протестировать splash нельзя в Expo Go и development build, нужен **preview** или **production** билд (EAS).

---

# Учебные ресурсы

**Копировать страницу**

Исследуйте подготовленный список ресурсов, чтобы узнать о Expo и React Native.

Теперь, когда приложение сделано, давайте узнаем больше о технологиях, которые мы использовали для его создания.
Создайте свой проект в приложение

Чтобы начать создавать новое приложение на вашей машине, вы можете использовать npx `create-expo-app@latest` и Настройте свою среду разработки последовательно.
Рекомендуемые ресурсы

После того, как вы создали свой новый проект, вы можете узнать больше о различных инструментах и концепциях, которые помогут вам в вашем путешествии по разработке приложения:

- Инструменты разработки: Справка инструментов Expo, которые помогут вам во время различных аспектов вашего путешествия по созданию приложений.
- Разработка: Использование сборки разработки позволяет вам получить полный контроль над процессом сборки вашего приложения и тестировать ваше приложение на устройстве или симуляторе.
- Обзор развития: Это обзор высокого уровня, в котором содержится подробная информация о ключевых концепциях разработки приложения с Expo и потоке петли развития ядра.
- Expo Router : Мы прошли через основы Expo Router и реализовали навигатор вкладки. Смотрите его документацию, чтобы узнать больше о библиотеке.
- Мы использовали прототипа Expo UI для создания нативных кнопок с Jetpack Compose на Android и SwiftUI на iOS. Мы также использовали его нижний лист, который работает на всех платформах. Посмотрите универсальные компоненты, Jetpack Compose и SwiftUI ссылки, чтобы узнать о других компонентах и модификаторах.
- Значок приложения и экран брызг: Вы можете узнать больше о настройке значка приложения и руководства по брызгам экрана. Кроме того, проверьте ссылку на настройки приложения для свойств, которые вы можете настроить в файл app.json.
- Распространение и представление приложений в магазины приложений: прочитайте эти ресурсы, чтобы узнать больше о том, как выпустить и отправить свое приложение в магазины приложений, как только оно будет готово к отправке.
- DebuggingОтладка: иногда что-то идет не так, и когда они это делают, вы можете использовать инструменты отладки, чтобы найти и исправить ошибки.

**React**  
Мы использовали компоненты React и API. Наличие твердого понимания React имеет важное значение для использования Expo для создания вашего приложения. Мы рекомендуем прочитать раздел «Быстрый старт» документации React и раздел «Крючки».

**React Native**
При разработке учебного приложения мы широко использовали React Native. Вы можете начать с руководства по основам React Native, чтобы узнать больше. Кроме того, проверьте следующие документы:

- Просмотр API Reference
- Текст API ссылка
- Платформа специфический код
- Представление данных в списке



Turbo Typing

Игра-гонка на скорость печати. Печатайте слова на клавиатуре, чтобы ваша машина ехала быстрее и обогнала двух ботов.




| № | Действие пользователя  | Ответ веб-сайта |
|---|---|---|
| 1 | Открывает страницу | Показывается меню: название, правила, лучшее время, кнопка «Старт» |
| 2 | Нажимает пробел или Enter (или кнопку) | Запускается обратный отсчёт 3-2-1, на трассе три машины: игрок и два бота |
| 3 | Отсчёт заканчивается | Начинается заезд, включается таймер, боты едут со случайной скоростью |
| 4 | Нажимает правильную букву | Буква засчитывается и становится зелёной, машина игрока движется вперёд |
| 5 | Печатает слово целиком | Начисляется бонус к скорости, появляется новое слово, счётчик слов +1 |
| 6 | Нажимает неправильную букву | Ошибка засчитывается, машина откатывается назад и мигает красным, счётчик ошибок +1 |
| 7 | Нажимает Ctrl, Alt или Cmd | Нажатие игнорируется (не считается ни верным, ни ошибкой) |
| 8 | Машина игрока доезжает до финиша | Заезд останавливается, определяется место. |
| 9 | Заезд закончен | Считаются результаты: время, WPM (скорость печати), точность в % |
| 11 | Закрывает и снова открывает игру | Лучшее время загружается из памяти и показывается в меню |
| 12 | Нажимает «Ещё заезд» (пробел) | Всё сбрасывается: позиции, ошибки, таймер; боты получают новую скорость |