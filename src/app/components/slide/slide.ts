import {Component, HostListener, input, output, signal} from '@angular/core';
import {SlideElement} from '../slide-element/SlideElement';

@Component({
  selector: 'app-slide',
  imports: [],
  templateUrl: './slide.html',
  styleUrl: './slide.sass',
  host: {
    '[style.display]': "'block'",
  }
})
export class Slide {

  elements = input<SlideElement[]>([])
  draggingElement: SlideElement | null = null
  selectedElement: SlideElement | null = null
  draggingCorner: number | null = null
  slideClick = output<PointerEvent>()
  elementDelete = output<SlideElement>()
  onChange = output<any>()

  click(event: PointerEvent) {
    this.slideClick.emit(event)
  }

  elementPointerDown(element: any) {
    this.draggingElement = element
  }

  selectElement(element: SlideElement) {
    this.selectedElement = element
  }

  @HostListener('window:keydown.delete', ['$event'])
  handleKeyDown(event: any) {
    if (!this.selectedElement) {
      return
    }
    this.elementDelete.emit(this.selectedElement)
    this.selectedElement = null
  }

  @HostListener('window:mousedown', ['$event'])
  handleWindowMouseDown(event: MouseEvent) {
    let target = event.target as HTMLElement
    if (target.parentElement?.tagName !== 'svg') {
      this.selectedElement = null
      this.draggingElement = null
      this.draggingCorner = null
    }
  }

  @HostListener('window:mousemove', ['$event'])
  handleWindowMouseMove(event: MouseEvent) {

    if (this.draggingCorner !== null && this.selectedElement !== null) {
      this.cornerPointerMove(event)
    }

    if (this.draggingElement !== null) {
      this.selectedElement = null
      this.draggingElement.translate(event.movementX, event.movementY)
    }

  }

  @HostListener('window:mouseup', ['$event'])
  handleWindowMouseUp(event: MouseEvent) {
    this.draggingCorner = null
    this.draggingElement = null
  }

  selectedBoundingBoxPoints(): any  [] {
    if (!this.selectedElement) {
      return []
    }
    let pos = this.selectedElement.position
    let w = this.selectedElement.width
    let h = this.selectedElement.height
    return [
      {id: 0, x: pos.x, y: pos.y},
      {id: 1, x: pos.x + w, y: pos.y},
      {id: 2, x: pos.x + w, y: pos.y + h},
      {id: 3, x: pos.x, y: pos.y + h}
    ]
  }

  getResizeCursor(pointId: number): string {
    switch (pointId) {
      case 0:
        return 'nwse-resize'
      case 1:
        return 'nesw-resize'
      case 2:
        return 'nwse-resize'
      case 3:
        return 'nesw-resize'
      default:
        return 'default'
    }
  }

  cornerPointerDown(pointId: number) {
    this.draggingCorner = pointId
  }


  cornerPointerMove(event: any) {
    if (this.draggingCorner === null || !this.selectedElement) {
      return
    }

    this.selectedElement.scaleCorner(event.movementX, event.movementY, this.draggingCorner)
  }
}
