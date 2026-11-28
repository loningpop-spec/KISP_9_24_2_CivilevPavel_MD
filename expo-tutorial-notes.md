# Конспект: Expo Tutorial (StickerSmash), главы 5–8

Источник: https://docs.expo.dev/tutorial/ (глава 5 — модалка, 6 — жесты, 7 — скриншот, 8 — конфигурация).

Структура проекта (Expo Router, папка `src/`):

```
src/
  app/
    _layout.tsx          # корневой layout
    (tabs)/index.tsx     # главный экран
  components/
    button(.android|.ios).tsx
    circle-button(.android|.ios).tsx
    icon-button(.android|.ios).tsx
    emoji-picker.tsx
    emoji-list.tsx
    emoji-sticker.tsx
    image-viewer.tsx
```

Платформенные файлы: `.android.tsx` и `.ios.tsx` используют Expo UI (нативные компоненты), `.tsx` без суффикса — веб (React Native компоненты).

---

## 5. Модальное окно (Create a modal)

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

## 6. Жесты (Add gestures)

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

## 7. Скриншот (Take a screenshot)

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

## 8. Конфигурация: status bar, иконка, splash screen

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

## Краткий итог

| Глава | Главное |
|-------|---------|
| 5. Modal | `BottomSheet` + `RNHostView`, `FlatList` с эмодзи, state для видимости и выбранного эмодзи |
| 6. Gestures | `GestureHandlerRootView`, `useTapGesture`, `usePanGesture`, `useSimultaneousGestures`, `useSharedValue`, `withSpring`, `clamp` |
| 7. Screenshot | `captureRef` + `Asset.create` (нативно), `data-uri` + `<a download>` (веб), права `writeOnly` |
| 8. Config | `StatusBar style="light"`, `icon.png`, `expo-splash-screen` с `backgroundColor: '#25292e'` |
