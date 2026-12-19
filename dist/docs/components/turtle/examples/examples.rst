.. tp-restructuredtext-viewer::
   :label: tp-turtle
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-turtle::
            :width: 420
            :height: 220
            :label: A square

            .. script::
               :type: tp/turtle

               turtle x=0 y=0 heading=0 speed=6
               forward 80
               right 90
               forward 80
               right 90
               forward 80
               right 90
               forward 80

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/turtle/turtle.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-turtle");
            element1.setAttribute("width", "420");
            element1.setAttribute("height", "220");
            element1.setAttribute("label", "A square");
            element1.append(document.createTextNode("\n    "));

            const element2 = document.createElement("script");
            element2.setAttribute("type", "tp/turtle");
            element2.textContent = "\n      turtle x=0 y=0 heading=0 speed=6\n      forward 80\n      right 90\n      forward 80\n      right 90\n      forward 80\n      right 90\n      forward 80\n    ";
            element1.append(element2);
            element1.append(document.createTextNode("\n  "));
            example.append(element1);

            document.body.append(example);

      .. example:: Dashed line

         .. tp-turtle::
            :width: 420
            :height: 220
            :label: Dashed line

            .. script::
               :type: tp/turtle

               turtle color=navy shape=none
               repeat(6) {
                 forward 12
                 move 6
               }

      .. example:: Olympic flag

         .. tp-turtle::
            :width: 480
            :height: 280
            :label: Olympic flag

            .. script::
               :type: tp/turtle

               grid background=var(--tp-neutral-100) color=var(--tp-neutral-200)
               # One white pen for the fabric and five pens in Olympic ring order.
               turtle name=flag x=-200 y=-100 heading=0.47745 z-index=0 color=white strokeWidth=10 shape=none speed=10
               turtle name=blue z-index=1 x=-82 y=-58 color=rgb(0,129,200) strokeWidth=5 shape=none
               turtle name=black z-index=1 x=0 y=-58 color=black strokeWidth=5 shape=none
               turtle name=red z-index=1 x=82 y=-58 color=rgb(238,51,78) strokeWidth=5 shape=none
               turtle name=yellow z-index=1 x=-41 y=-21 color=rgb(252,177,49) strokeWidth=5 shape=none
               turtle name=green z-index=1 x=41 y=-21 color=rgb(0,166,81) strokeWidth=5 shape=none

               define ringStep(pen) {
                 use pen
                 forward 3.77
                 left 6
               }

               # Each round paints a white stripe and one segment of every ring.
               define round(turn) {
                 use flag
                 forward 400.014
                 left turn
                 call ringStep(blue)
                 call ringStep(black)
                 call ringStep(red)
                 call ringStep(yellow)
                 call ringStep(green)
               }
               repeat(30) {
                 call round(179.0451)
                 call round(-179.0451)
               }

      .. example:: Polygon rosette

         .. tp-turtle::
            :width: 420
            :height: 220
            :label: Polygon rosette

            .. script::
               :type: tp/turtle

               define polygon(sides, length) {
                 repeat(sides) {
                   forward length
                   right 360/sides
                 }
               }
               turtle color=purple shape=none
               repeat(8) {
                 call polygon(3, 40)
                 right 45
               }

      .. example:: Recursive square spiral

         .. tp-turtle::
            :width: 420
            :height: 220
            :label: Recursive square spiral

            .. script::
               :type: tp/turtle

               define spiral(count, length) {
                 forward length
                 right 90
                 if(count-1, call spiral(count-1, (length)*0.8), move 0)
               }
               turtle color=teal shape=none
               call spiral(8, 80)

      .. example:: Recursive tree

         .. tp-turtle::
            :width: 420
            :height: 220
            :label: Recursive tree

            .. script::
               :type: tp/turtle

               define tree(depth, length) {
                 forward length
                 if(depth, call fork(depth, length), move 0)
               }
               define fork(depth, length) {
                 push
                 left 30
                 call tree(depth-1, (length)*0.7)
                 pop
                 push
                 right 30
                 call tree(depth-1, (length)*0.7)
                 pop
               }
               turtle heading=-90 color=seagreen shape=none
               call tree(4, 60)
