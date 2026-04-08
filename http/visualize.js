import { Log } from "./log.js";

export class Visualize {
  constructor(simulation) {
    this.simulation = simulation;
    this.width = 0;
    this.height = 0;
  }

  canvas_simple(div_id, scale) {
    this.width = this.simulation.dims.n_x * scale;
    this.height = this.simulation.params.n_iterations * scale;
    const div = document.getElementById(div_id);
    if (!div) {
      return;
    }

    const div_html = new html.Element(div);
    div_html.clear();
    this.canvas = div_html.add_ele("canvas", "visualize");
    this.canvas.ele.width = this.width;
    this.canvas.ele.height = this.height;
    const ctx = this.canvas.ele.getContext("2d");

    for (let y = 0; y <= this.simulation.n_results(); y++) {
      let data = this.simulation.result(y);
      if (!data) {
        break;
      }
      for (let x = 0; x < data.length; x += 1) {
        if (data[x] != 0) {
          ctx.fillStyle = "green";
        } else {
          ctx.fillStyle = "lightgreen";
        }
        ctx.fillRect(x * scale, y * scale, scale, scale);
      }
    }
  }
}
