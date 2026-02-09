export class Point {
  constructor(public x: number, public y: number) {
  }

  public add(other: Point): Point {
    return new Point(this.x + other.x, this.y + other.y)
  }

  public addTo(other: Point): void {
    this.x += other.x
    this.y += other.y
  }

  public sub(other: Point): Point {
    return new Point(this.x - other.x, this.y - other.y)
  }

  public subTo(other: Point): void {
    this.x -= other.x
    this.y -= other.y
  }

  public scale(s: number): Point {
    return new Point(this.x * s, this.y * s)
  }

  public scaleTo(s: number): void {
    this.x *= s
    this.y *= s
  }

  public mul(other: Point): Point {
    return new Point(this.x * other.x, this.y * other.y)
  }

  public norm(): number {
    return Math.sqrt(this.x * this.x + this.y * this.y)
  }

}

export class SlideElement {
  private _id: number
  private _mesh: Point[]
  private _position: Point

  constructor(id: number, x: number, y: number) {
    this._id = id
    this._position = new Point(x, y)
    this._mesh = [
      new Point(50, 0),
      new Point(0, 100),
      new Point(100, 100)
    ]
  }

  public get points(): string {
    return this._mesh.map(point => point.add(this._position))
      .map(point => `${point.x},${point.y}`).join(' ')
  }

  public get style(): string {
    return 'fill:lime;stroke:purple;stroke-width:3'
  }

  public get id(): number {
    return this._id
  }

  public translate(dx: number, dy: number): void {
    this._position.addTo(new Point(dx, dy))
  }

  public get position(): Point {
    return this._position
  }

  public get width(): number {
    let xs = this._mesh.map(p => p.x)
    return Math.max(...xs) - Math.min(...xs) + 3
  }

  public get height(): number {
    let ys = this._mesh.map(p => p.y)
    return Math.max(...ys) - Math.min(...ys) + 3
  }

  public getBoundingBox(): {minX: number, minY: number, maxX: number, maxY: number} {
    const minX = Math.min(...this._mesh.map(p => p.x)) + this._position.x
    const maxX = Math.max(...this._mesh.map(p => p.x)) + this._position.x
    const minY = Math.min(...this._mesh.map(p => p.y)) + this._position.y
    const maxY = Math.max(...this._mesh.map(p => p.y)) + this._position.y
    return {minX, minY, maxX, maxY}
  }

  public scaleCorner(dx: number, dy: number, c: number): void {
    const { minX, minY, maxX, maxY } = this.getBoundingBox()

    const w = maxX - minX
    const h = maxY - minY
    if (w === 0 || h === 0) return

    const moveLeft   = (c === 0 || c === 6 || c === 7)
    const moveTop    = (c === 0 || c === 2 || c === 1)
    const moveRight  = (c === 2 || c === 4 || c === 3)
    const moveBottom = (c === 4 || c === 6 || c === 5)

    const newMinX = moveLeft   ? minX + dx : minX
    const newMaxX = moveRight  ? maxX + dx : maxX
    const newMinY = moveTop    ? minY + dy : minY
    const newMaxY = moveBottom ? maxY + dy : maxY

    const sx = (newMaxX - newMinX) / w
    const sy = (newMaxY - newMinY) / h

    if (moveLeft)  this._position.x += dx
    if (moveTop)   this._position.y += dy

    this._mesh = this._mesh.map(p =>
      new Point(p.x * sx, p.y * sy)
    )
  }

}
