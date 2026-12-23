.. tp-restructuredtext-viewer::
   :label: tp-graph-geometric-optics
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-graph-geometric-optics::
            :id: optics-example
            :toolbar:
            :grid:
            :grid-size: 20
            :message: Move the lens or screen and inspect the paraxial analysis.
            :src: /docs/components/graph-geometric-optics/examples/converging-lens.json

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/graph-geometric-optics/graph-geometric-optics.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-graph-geometric-optics");
            element1.setAttribute("id", "optics-example");
            element1.setAttribute("toolbar", "");
            element1.setAttribute("grid", "");
            element1.setAttribute("grid-size", "20");
            element1.setAttribute("message", "Move the lens or screen and inspect the paraxial analysis.");
            element1.setAttribute("src", "/docs/components/graph-geometric-optics/examples/converging-lens.json");
            example.append(element1);

            document.body.append(example);

      .. example:: Glass slab in water

         .. tp-graph-geometric-optics::
            :toolbar: view measure analysis fullscreen
            :grid:
            :grid-size: 20
            :src: /docs/components/graph-geometric-optics/examples/immersed-slab.json

      .. example:: Magnifying glass

         .. tp-graph-geometric-optics::
            :toolbar: view parameters
            :grid:
            :grid-size: 20
            :message: Select the object and change X from 0 to 200, then to 240. Keep Y at 0.
            :src: /docs/components/graph-geometric-optics/examples/magnifying-glass.json
