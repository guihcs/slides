import {Component, HostListener, signal} from '@angular/core';
import {Point, SlideElement} from './components/slide-element/SlideElement';
import {Slide} from './components/slide/slide';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [
    Slide
  ],
  styleUrl: './app.sass'
})
export class App {
  ids = 0
  elementToAdd: any
  elements = signal<SlideElement[]>([])
  slides: any = [[]]
  currentSlideIndex = 0

  undoStack: any[] = []

  get currentSlide() {
    return this.slides[this.currentSlideIndex]
  }
  addSlide() {
    this.slides.push([])
    this.changeSlide(this.slides.length - 1)
  }

  changeSlide(index: number) {
    this.currentSlideIndex = index
    this.elements.set(this.currentSlide)
  }

  addSquare() {
    this.elementToAdd = SlideElement
  }

  slideClick(event: PointerEvent) {
    if (!this.elementToAdd) {
      return
    }
    this.currentSlide.push(new this.elementToAdd(this.ids, event.offsetX, event.offsetY))
    this.elements.set(this.currentSlide)

    this.undoStack.push({action: this.elementDeleteById, args: [this.ids]})

    this.ids++
    this.elementToAdd = null
  }

  elementDelete(element: SlideElement) {
    this.elementDeleteById(element.id)
  }

  elementDeleteById(id: number) {
    this.slides[this.currentSlideIndex] = this.currentSlide.filter((e: any) => e.id !== id)
    this.elements.set(this.currentSlide)
  }



  @HostListener('window:keydown', ['$event'])
  handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'z' && event.ctrlKey) {
      const lastAction = this.undoStack.pop()
      if (lastAction) {
        lastAction.action.apply(this, lastAction.args)
      }
    }
  }

  onSlideChange(event: any) {
    console.log(event)
  }






}
