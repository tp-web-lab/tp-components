.. tp-restructuredtext-viewer::
   :label: tp-suguru
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-suguru::

            1. 3!214!3
            2. 14321
            3. 52!153
            4. 1434!2
            5. 35!215!
            6. 14342
            7. 2!5151

            Regions

            1. a1c1c2b2a1
            2. a2a3b3a2
            3. c3c4a4a5
            4. b5
            5. d1d3e3e2d1
            6. d4c5e5e4
            7. e1g1g2f2e1
            8. f3g3g4f5
            9. g5

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/suguru/suguru.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-suguru");
            element1.append(document.createTextNode("\n  "));

            const element2 = document.createElement("ol");
            element2.append(document.createTextNode("\n    "));

            const element3 = document.createElement("li");
            element3.append(document.createTextNode("3!214!3"));
            element2.append(element3);
            element2.append(document.createTextNode("\n    "));

            const element4 = document.createElement("li");
            element4.append(document.createTextNode("14321"));
            element2.append(element4);
            element2.append(document.createTextNode("\n    "));

            const element5 = document.createElement("li");
            element5.append(document.createTextNode("52!153"));
            element2.append(element5);
            element2.append(document.createTextNode("\n    "));

            const element6 = document.createElement("li");
            element6.append(document.createTextNode("1434!2"));
            element2.append(element6);
            element2.append(document.createTextNode("\n    "));

            const element7 = document.createElement("li");
            element7.append(document.createTextNode("35!215!"));
            element2.append(element7);
            element2.append(document.createTextNode("\n    "));

            const element8 = document.createElement("li");
            element8.append(document.createTextNode("14342"));
            element2.append(element8);
            element2.append(document.createTextNode("\n    "));

            const element9 = document.createElement("li");
            element9.append(document.createTextNode("2!5151"));
            element2.append(element9);
            element2.append(document.createTextNode("\n  "));
            element1.append(element2);
            element1.append(document.createTextNode("\n  "));

            const element10 = document.createElement("p");
            element10.append(document.createTextNode("Regions"));
            element1.append(element10);
            element1.append(document.createTextNode("\n  "));

            const element11 = document.createElement("ol");
            element11.append(document.createTextNode("\n    "));

            const element12 = document.createElement("li");
            element12.append(document.createTextNode("a1c1c2b2a1"));
            element11.append(element12);
            element11.append(document.createTextNode("\n    "));

            const element13 = document.createElement("li");
            element13.append(document.createTextNode("a2a3b3a2"));
            element11.append(element13);
            element11.append(document.createTextNode("\n    "));

            const element14 = document.createElement("li");
            element14.append(document.createTextNode("c3c4a4a5"));
            element11.append(element14);
            element11.append(document.createTextNode("\n    "));

            const element15 = document.createElement("li");
            element15.append(document.createTextNode("b5"));
            element11.append(element15);
            element11.append(document.createTextNode("\n    "));

            const element16 = document.createElement("li");
            element16.append(document.createTextNode("d1d3e3e2d1"));
            element11.append(element16);
            element11.append(document.createTextNode("\n    "));

            const element17 = document.createElement("li");
            element17.append(document.createTextNode("d4c5e5e4"));
            element11.append(element17);
            element11.append(document.createTextNode("\n    "));

            const element18 = document.createElement("li");
            element18.append(document.createTextNode("e1g1g2f2e1"));
            element11.append(element18);
            element11.append(document.createTextNode("\n    "));

            const element19 = document.createElement("li");
            element19.append(document.createTextNode("f3g3g4f5"));
            element11.append(element19);
            element11.append(document.createTextNode("\n    "));

            const element20 = document.createElement("li");
            element20.append(document.createTextNode("g5"));
            element11.append(element20);
            element11.append(document.createTextNode("\n  "));
            element1.append(element11);
            element1.append(document.createTextNode("\n"));
            example.append(element1);

            document.body.append(example);
