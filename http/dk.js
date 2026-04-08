import init, {
  Parameters,
  Probabilities,
  Params,
  Dims,
  TopoBc,
  Simulation,
} from "../pkg/dprs_wasm.js";
import { Log } from "./log.js";
import * as html from "./html.js";
import * as utils from "./utils.js";
import * as storage from "./storage.js";
import * as visualize from "./visualize.js";
import * as simulation from "./simulation.js";

class Main {
  constructor(params) {
    this.Probabilities = Probabilities;
    this.storage = new storage.DBStorage("Storage", this.db_init.bind(this));

    this.parameters = new Parameters();
    this.simulation = new Simulation(this.parameters);

    this.probabilities = new Probabilities();
    this.probabilities.p_initial = 0.7;
    this.probabilities.p_1 = 0.5;

    this.params = new Params();
    this.params.n_iterations = 600;
    this.params.sample_period = 1;
    this.params.random_seed = 1;

    this.dims = new Dims();
    this.dims.n_x = 400;

    this.populate_values();
    this.run_simulation();
  }

  get_float(id, min, max) {
    const e = document.getElementById(id);
    if (!e) {
      return 0;
    }
    var p = Number.parseFloat(e.value);
    if (!(p >= min && p <= max)) {
      p = (min + max) / 2;
    }
    e.value = p.toString();
    return p;
  }

  get_int(id, min, max) {
    const e = document.getElementById(id);
    if (!e) {
      return min;
    }
    var p = Number.parseInt(e.value);
    if (!(p >= min && p <= max)) {
      p = min;
    }
    e.value = p.toString();
    return p;
  }

  populate_value(id, value) {
    const e = document.getElementById(id);
    if (e) {
      e.value = value.toString();
    }
  }

  populate_values() {
    this.populate_value("p_initial", this.probabilities.p_initial);
    this.populate_value("p_1", this.probabilities.p_1);
    this.populate_value("p_2", this.probabilities.p_2);
    this.populate_value("n_iterations", this.params.n_iterations);
    this.populate_value("sample_period", this.params.sample_period);
    this.populate_value("random_seed", this.params.random_seed);
    this.populate_value("width", this.dims.n_x);
  }

  run_simulation() {
    this.probabilities.p_initial = this.get_float("p_initial", 0, 1);
    this.probabilities.p_1 = this.get_float("p_1", 0, 1);
    this.probabilities.p_2 = this.get_float("p_2", 0, 1);
    this.params.n_iterations = this.get_int("n_iterations", 0, 10000);
    this.params.sample_period = this.get_int("sample_period", 1, 10000);
    this.params.random_seed = this.get_int("random_seed", 1, 10000);
    this.dims.n_x = this.get_int("width", 10, 10000);
    this.run_simulation2();
    this.visualize_simulation();
  }

  run_simulation2() {
    const t = new TopoBc();
    t.periodic = true;

    this.parameters.probabilities = this.probabilities;
    this.parameters.dims = this.dims;
    this.parameters.topo_bc_x = t;
    this.parameters.topo_bc_y = t;
    this.parameters.topo_bc_z = t;
    this.parameters.params = this.params;

    this.simulation = new Simulation(this.parameters);
    this.simulation.simulate();
  }

  visualize_simulation() {
    this.width = this.dims.n_x * 2;
    this.height = this.params.n_iterations * 2;
    const div = document.getElementById("Visualize");
    if (div) {
      const div_html = new html.Element(div);
      div_html.clear();
      this.canvas = div_html.add_ele("canvas", "visualize");
      this.canvas.ele.width = this.width;
      this.canvas.ele.height = this.height;
      const ctx = this.canvas.ele.getContext("2d");

      for (
        let y = 0;
        y <= this.params.n_iterations / this.params.sample_period;
        y++
      ) {
        console.log(y);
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
          ctx.fillRect(x * 2, y * 2, 2, 2);
        }
      }
    }
  }

  db_init(success) {
    if (!success) {
      console.log("Error: failed to open database");
      return;
    }
  }
}

window.main = null;
function complete_init() {
  const location_url = new URL(location);
  window.log = new Log(document.getElementById("Log"));
  window.main = new Main(location_url.searchParams);
}

window.addEventListener("load", (e) => {
  init().then(() => {
    complete_init();
  });
});
