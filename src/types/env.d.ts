/// <reference types="vite/client" />
import type { MessageApiInjection, DialogApiInjection } from 'naive-ui/lib/message/src/MessageProvider'

declare global {
	interface Window {
		$message: MessageApiInjection
		$dialog: DialogApiInjection
	}
}
