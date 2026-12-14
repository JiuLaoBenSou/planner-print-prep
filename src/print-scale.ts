import './content';
import './print-scale.css';
import {defaults, mm, plan, toMm} from './core';

const panel = document.querySelector<HTMLElement>('#scale-tool')!;
const source = panel.querySelector<HTMLSelectElement>('#from-size')!;
const target = panel.querySelector<HTMLSelectElement>('#to-size')!;
const band = panel.querySelector<HTMLInputElement>('#binding-space')!;
const percent = panel.querySelector<HTMLElement>('#fit-percent')!;
const detail = panel.querySelector<HTMLElement>('#fit-explanation')!;
const paper = panel.querySelector<HTMLElement>('.scale-paper')!;
const design = paper.querySelector<HTMLElement>('div')!;

function dimensions(select: HTMLSelectElement) {
  const {width, height} = select.selectedOptions[0].dataset;
  return [Number(width), Number(height)];
}

function update() {
  paper.hidden = !band.validity.valid;
  band.setAttribute('aria-invalid', String(paper.hidden));
  if (paper.hidden) {
    percent.textContent = 'Check binding space';
    detail.textContent = 'Enter 0 to 20 mm in steps of 0.1 mm.';
    return;
  }
  const [w, h] = dimensions(source);
  const [tw, th] = dimensions(target);
  const width = mm(w), height = mm(h);
  const sample = {width, height, rotation:0, crop:{x:0, y:0, width, height}};
  // Use the same portrait fit and front-side binding calculation as PDF export.
  const {scale, trim, content} = plan({pages:[sample], warnings:[]}, {
    ...defaults, trim:'Custom', customWidth:tw, customHeight:th,
    mode:'single', scale:'fit', band:band.valueAsNumber
  }).pages[0];
  const cw = toMm(content.width), ch = toMm(content.height);
  const gapX = Math.max(0, (tw - band.valueAsNumber - cw)/2);
  const gapY = Math.max(0, (th - ch)/2);
  const space = gapY >= 0.005 ? `${gapY.toFixed(2)} mm above and below.`
    : gapX >= 0.005 ? `${gapX.toFixed(2)} mm on each side inside the usable area.`
    : 'The page fills the usable area.';
  percent.textContent = `${(scale*100).toFixed(2)}%`;
  detail.textContent = `Fitted page size is ${cw.toFixed(2)} × ${ch.toFixed(2)} mm. ${space}`;
  paper.style.aspectRatio = `${tw} / ${th}`;
  paper.style.setProperty('--strip', `${band.valueAsNumber/tw*100}%`);
  Object.assign(design.style, {
    left: `${(content.x-trim.x)/trim.width*100}%`, top: `${(content.y-trim.y)/trim.height*100}%`,
    width: `${content.width/trim.width*100}%`, height: `${content.height/trim.height*100}%`
  });
}

panel.addEventListener('input', update);
update();
panel.hidden = false;
