.. tp-restructuredtext-viewer::
   :label: tp-logiku
   :allow-script:

   .. script::
      :type: tp/restructuredtext

      .. example:: Basic usage

         .. tp-logiku::

            Zones
               Study
                  a1a2c2c1

               Gallery
                  a3c3

            Permitted
               Armchair
                  a1

               Rug
                  b2

            Blocked
               Plant
                  a2

               Table
                  b3

            Clues
               A
                  I was sitting in the armchair.

               B
                  I was in the gallery.

            Openings
               Door
                  b2:E

               Window
                  a1:N

            Solution
               - a1
               - c3
               - b2

      .. example:: Javascript API

         .. script::
            :type: module

            import "/components/logiku/logiku.js";

            const example = document.createDocumentFragment();

            const element1 = document.createElement("tp-logiku");
            element1.append(document.createTextNode("\n  "));

            const element2 = document.createElement("dl");
            element2.append(document.createTextNode("\n    "));

            const element3 = document.createElement("dt");
            element3.append(document.createTextNode("Zones"));
            element2.append(element3);
            element2.append(document.createTextNode("\n    "));

            const element4 = document.createElement("dd");
            element4.append(document.createTextNode("\n      "));

            const element5 = document.createElement("dl");
            element5.append(document.createTextNode("\n        "));

            const element6 = document.createElement("dt");
            element6.append(document.createTextNode("Study"));
            element5.append(element6);
            element5.append(document.createTextNode("\n        "));

            const element7 = document.createElement("dd");
            element7.append(document.createTextNode("a1a2c2c1"));
            element5.append(element7);
            element5.append(document.createTextNode("\n        "));

            const element8 = document.createElement("dt");
            element8.append(document.createTextNode("Gallery"));
            element5.append(element8);
            element5.append(document.createTextNode("\n        "));

            const element9 = document.createElement("dd");
            element9.append(document.createTextNode("a3c3"));
            element5.append(element9);
            element5.append(document.createTextNode("\n      "));
            element4.append(element5);
            element4.append(document.createTextNode("\n    "));
            element2.append(element4);
            element2.append(document.createTextNode("\n    "));

            const element10 = document.createElement("dt");
            element10.append(document.createTextNode("Permitted"));
            element2.append(element10);
            element2.append(document.createTextNode("\n    "));

            const element11 = document.createElement("dd");
            element11.append(document.createTextNode("\n      "));

            const element12 = document.createElement("dl");
            element12.append(document.createTextNode("\n        "));

            const element13 = document.createElement("dt");
            element13.append(document.createTextNode("Armchair"));
            element12.append(element13);
            element12.append(document.createTextNode("\n        "));

            const element14 = document.createElement("dd");
            element14.append(document.createTextNode("a1"));
            element12.append(element14);
            element12.append(document.createTextNode("\n        "));

            const element15 = document.createElement("dt");
            element15.append(document.createTextNode("Rug"));
            element12.append(element15);
            element12.append(document.createTextNode("\n        "));

            const element16 = document.createElement("dd");
            element16.append(document.createTextNode("b2"));
            element12.append(element16);
            element12.append(document.createTextNode("\n      "));
            element11.append(element12);
            element11.append(document.createTextNode("\n    "));
            element2.append(element11);
            element2.append(document.createTextNode("\n    "));

            const element17 = document.createElement("dt");
            element17.append(document.createTextNode("Blocked"));
            element2.append(element17);
            element2.append(document.createTextNode("\n    "));

            const element18 = document.createElement("dd");
            element18.append(document.createTextNode("\n      "));

            const element19 = document.createElement("dl");
            element19.append(document.createTextNode("\n        "));

            const element20 = document.createElement("dt");
            element20.append(document.createTextNode("Plant"));
            element19.append(element20);
            element19.append(document.createTextNode("\n        "));

            const element21 = document.createElement("dd");
            element21.append(document.createTextNode("a2"));
            element19.append(element21);
            element19.append(document.createTextNode("\n        "));

            const element22 = document.createElement("dt");
            element22.append(document.createTextNode("Table"));
            element19.append(element22);
            element19.append(document.createTextNode("\n        "));

            const element23 = document.createElement("dd");
            element23.append(document.createTextNode("b3"));
            element19.append(element23);
            element19.append(document.createTextNode("\n      "));
            element18.append(element19);
            element18.append(document.createTextNode("\n    "));
            element2.append(element18);
            element2.append(document.createTextNode("\n    "));

            const element24 = document.createElement("dt");
            element24.append(document.createTextNode("Clues"));
            element2.append(element24);
            element2.append(document.createTextNode("\n    "));

            const element25 = document.createElement("dd");
            element25.append(document.createTextNode("\n      "));

            const element26 = document.createElement("dl");
            element26.append(document.createTextNode("\n        "));

            const element27 = document.createElement("dt");
            element27.append(document.createTextNode("A"));
            element26.append(element27);
            element26.append(document.createTextNode("\n        "));

            const element28 = document.createElement("dd");
            element28.append(document.createTextNode("I was sitting in the armchair."));
            element26.append(element28);
            element26.append(document.createTextNode("\n        "));

            const element29 = document.createElement("dt");
            element29.append(document.createTextNode("B"));
            element26.append(element29);
            element26.append(document.createTextNode("\n        "));

            const element30 = document.createElement("dd");
            element30.append(document.createTextNode("I was in the gallery."));
            element26.append(element30);
            element26.append(document.createTextNode("\n      "));
            element25.append(element26);
            element25.append(document.createTextNode("\n    "));
            element2.append(element25);
            element2.append(document.createTextNode("\n    "));

            const element31 = document.createElement("dt");
            element31.append(document.createTextNode("Openings"));
            element2.append(element31);
            element2.append(document.createTextNode("\n    "));

            const element32 = document.createElement("dd");
            element32.append(document.createTextNode("\n      "));

            const element33 = document.createElement("dl");
            element33.append(document.createTextNode("\n        "));

            const element34 = document.createElement("dt");
            element34.append(document.createTextNode("Door"));
            element33.append(element34);
            element33.append(document.createTextNode("\n        "));

            const element35 = document.createElement("dd");
            element35.append(document.createTextNode("b2:E"));
            element33.append(element35);
            element33.append(document.createTextNode("\n        "));

            const element36 = document.createElement("dt");
            element36.append(document.createTextNode("Window"));
            element33.append(element36);
            element33.append(document.createTextNode("\n        "));

            const element37 = document.createElement("dd");
            element37.append(document.createTextNode("a1:N"));
            element33.append(element37);
            element33.append(document.createTextNode("\n      "));
            element32.append(element33);
            element32.append(document.createTextNode("\n    "));
            element2.append(element32);
            element2.append(document.createTextNode("\n    "));

            const element38 = document.createElement("dt");
            element38.append(document.createTextNode("Solution"));
            element2.append(element38);
            element2.append(document.createTextNode("\n    "));

            const element39 = document.createElement("dd");
            element39.append(document.createTextNode("\n      "));

            const element40 = document.createElement("ul");
            element40.append(document.createTextNode("\n        "));

            const element41 = document.createElement("li");
            element41.append(document.createTextNode("a1"));
            element40.append(element41);
            element40.append(document.createTextNode("\n        "));

            const element42 = document.createElement("li");
            element42.append(document.createTextNode("c3"));
            element40.append(element42);
            element40.append(document.createTextNode("\n        "));

            const element43 = document.createElement("li");
            element43.append(document.createTextNode("b2"));
            element40.append(element43);
            element40.append(document.createTextNode("\n      "));
            element39.append(element40);
            element39.append(document.createTextNode("\n    "));
            element2.append(element39);
            element2.append(document.createTextNode("\n  "));
            element1.append(element2);
            element1.append(document.createTextNode("\n"));
            example.append(element1);

            document.body.append(example);

      .. example:: French restaurant investigation

         .. tp-logiku::
            :lang: en
            :all-rooms:

            Zones
               Restroom
                  a1b1b3a3

               Dining room
                  c1c3b4a4a5b5c6c7e7e1

               Kitchen
                  a6a9d9d8b8b6

               Terrace
                  f1g1g4h5h7g7g9e9e8f8f1

               VIP area
                  h1h4i4i1

               Sea
                  i5i9h9h8

            Permitted
               Armchair
                  a2c1c3c6d2d5f2f4f7g1g4g6h2i4

               Rug
                  a4a5b1b2b3c7d7f5f6

            Blocked
               Table
                  a3a8c9d1d3d4d6d8d9g2g3g5g7g8h1i3

               Shelves
                  a6a7b9

               Plant
                  a1e1e9

            Clues
               A
                  He was on the terrace. He was not sitting down.

               B
                  She was next to a shelf.

               C
                  She was sitting in an armchair in the dining room.

               D
                  She was not next to a table.

               E
                  He was in the restroom.

               F
                  He was south of D.

               G
                  He was sitting with B.

               H
                  H was the only person on a rug.

            Solution
               - g9
               - b7
               - d5
               - h4
               - a2
               - i1
               - c8
               - f6
               - e3

      .. example:: Dock investigation

         .. tp-logiku::
            :lang: en

            Zones
               Dock
                  a1a2b2b1

            Permitted
               Canoe:🛶
                  a1

            Blocked
               Anchor:⚓
                  a2

            Clues
               A
                  I was in the canoe.

            Assertions
               - The victim was south of the canoe.

            Solution
               - a1
               - b2
