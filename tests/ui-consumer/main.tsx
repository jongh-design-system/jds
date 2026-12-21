import "@jongh/ui/theme/default.css"

import {
  Accordion,
  Avatar,
  Badge,
  Box,
  Button,
  Calendar,
  Center,
  Checkbox,
  Dialog,
  Grid,
  HStack,
  Select,
  Slider,
  Tabs,
  TextField,
  Toast,
  VStack,
} from "@jongh/ui"
import { createRoot } from "react-dom/client"

const toast = Toast.createToastManager()

createRoot(document.getElementById("root")!).render(
  <main style={{ maxWidth: 640, margin: "32px auto", padding: 16 }}>
    <VStack gap="5">
      <Center style={{ height: 72, border: "1px dashed #aaa" }}>
        <Badge data-testid="brand-badge" tone="brand" variant="weak">
          JDS
        </Badge>
      </Center>
      <HStack align="center" gap={{ base: "2", md: "4" }}>
        <Avatar.Root>
          <Avatar.Fallback>JD</Avatar.Fallback>
        </Avatar.Root>
        <Box color="fg.neutral">프로필</Box>
      </HStack>
      <Grid columns={2} gap="3">
        <TextField id="name" label="이름" placeholder="이름 입력" />
        <Select.Root>
          <Select.Trigger aria-label="언어">
            <Select.Value placeholder="언어 선택" />
          </Select.Trigger>
          <Select.Content>
            <Select.Item value="ko">한국어</Select.Item>
            <Select.Item value="en">English</Select.Item>
          </Select.Content>
        </Select.Root>
      </Grid>
      <Checkbox label="알림 받기" />
      <Slider.Root defaultValue={[50]}>
        <Slider.Track>
          <Slider.Range />
        </Slider.Track>
        <Slider.Thumb aria-label="음량" />
      </Slider.Root>
      <Tabs.Root defaultValue="settings">
        <Tabs.List>
          <Tabs.Trigger value="settings">설정</Tabs.Trigger>
          <Tabs.Trigger value="calendar">달력</Tabs.Trigger>
          <Tabs.Indicator />
        </Tabs.List>
        <Tabs.Content value="settings">
          <Accordion.Root type="single" collapsible>
            <Accordion.Item value="info">
              <Accordion.Trigger>패키지 정보</Accordion.Trigger>
              <Accordion.Content>@jongh/ui</Accordion.Content>
            </Accordion.Item>
          </Accordion.Root>
        </Tabs.Content>
        <Tabs.Content value="calendar">
          <Calendar.Root type="single">
            <Calendar.Header />
            <Calendar.Weekday />
            <Calendar.Days />
          </Calendar.Root>
        </Tabs.Content>
      </Tabs.Root>
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <Button>저장</Button>
        </Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Title>변경사항 저장</Dialog.Title>
          <Dialog.Description>설정을 저장할까요?</Dialog.Description>
          <Dialog.Close asChild>
            <Button onClick={() => toast.add({ message: "저장했어요" })}>
              확인
            </Button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Root>
      <Toast.Provider toastManager={toast}>
        <Toast.Portal>
          <Toast.Viewport />
        </Toast.Portal>
      </Toast.Provider>
    </VStack>
  </main>,
)
