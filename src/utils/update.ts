type DispatchFunction = () => void

export class Updater {
	oldScript: string[]
	newScript: string[]
	dispatch: { [key: string]: DispatchFunction[] }
	interVal: NodeJS.Timer | null

	constructor(options: { timer?: number }) {
		this.oldScript = []
		this.newScript = []
		this.dispatch = {}
		this.interVal = null
		this.init()
		this.timing(options.timer || 1000 * 30)
	}

	async init(): Promise<void> {
		const html = await this.getHtml()
		this.oldScript = this.parserScript(html)
	}

	async getHtml(): Promise<string> {
		const html = await fetch('/').then((res) => res.text())
		return html
	}

	parserScript(html: string): string[] {
		const reg = new RegExp(/<script(?:\s+[^>]*)?>(.*?)<\/script\s*>/gi)
		const matches = html.match(reg)
		return matches || []
	}

	on(key: string, fn: DispatchFunction): Updater {
		;(this.dispatch[key] || (this.dispatch[key] = [])).push(fn)
		return this
	}

	compare(oldArr: string[], newArr: string[]): void {
		const base = oldArr.length
		const arr = Array.from(new Set(oldArr.concat(newArr)))
		if (arr.length === base) {
			this.dispatch['no-update']?.forEach((fn) => {
				fn()
			})
		} else {
			this.dispatch['update']?.forEach((fn) => {
				fn()
			})
		}
	}

	timing(time: number): void {
		this.interVal = setInterval(async () => {
			const newHtml = await this.getHtml()
			this.newScript = this.parserScript(newHtml)
			this.compare(this.oldScript, this.newScript)
		}, time)
	}

	closeInval(): void {
		if (this.interVal) {
			clearInterval(this.interVal as unknown as number)
			this.interVal = null
		}
	}
}

export function useUpdate(timer: number): Updater {
	const updater = new Updater({ timer })
	return updater
}
