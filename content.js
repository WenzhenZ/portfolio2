// Edit text inside quotation marks to update the site.
window.portfolio = {
  "name": "Wenzhen Zhang",
  "field": "Mechanical Engineering",
  "portrait": "images/profile.jpg",
  "portraitAlt": "Portrait of Wenzhen Zhang",
  "about": "I’m Wenzhen Zhang, a master’s student in mechanical engineering at Carnegie Mellon University, focusing on robotics and controls. I enjoy building prototypes and testing how they behave.I’m especially interested in how mechanical design, sensing, and control work together to make machines more reliable.",
  "personalNote": "",
  "email": "Wenzhen_Zhang_work@outlook.com",
  "resumePdf": "wenzhen-zhang-resume.pdf",
  "resumeSections": [
    {
      "title": "Education",
      "entries": [
        "Carnegie Mellon University · M.S. Mechanical Engineering · Robotics and Controls · Expected May 2027",
        "University of Delaware · Mechanical Engineering and Applied Mathematics · Computer Science minor · May 2025"
      ]
    },
    {
      "title": "Technical Skills",
      "entries": [
        "Controls & robotics · MATLAB/Simulink, PID, ROS 2, sensor fusion",
        "Embedded systems & programming · C/C++, PLCs, Python",
        "Mechanical design · SolidWorks, NX, 3D printing"
      ]
    },
    {
      "title": "Experience",
      "entries": [
        "Putten Equipment · Equipment Engineer · PLCs and electromechanical troubleshooting",
        "ASML · Mechanical Engineer · Precision motion and embedded control",
        "University of Delaware · Teaching Assistant · Programming and engineering courses"
      ]
    },
    {
      "title": "Research",
      "entries": [
        "Carnegie Mellon University · Object association and mapping",
        "Carnegie Mellon University · Classical and nonlinear control"
      ]
    }
  ],
  "projects": [
    {
      "id": "wooden-bike",
      "title": "Wooden-Frame Balance Bike",
      "category": "Mechanical design · CNC fabrication",
      "summary": "Designed, built, and evaluated a full-scale, foot-propelled wooden balance bike for adults.",
      "image": "images/wooden-bike.jpg",
      "alt": "Front view of an adult balance bike with a plywood frame",
      "caption": "",
      "format": "IDEC",
      "introduction": "Adults who need to transport or store a bike can benefit from a compact design. Our goal was to build a full-scale, foot-propelled balance bike that could fit in a travel bag.",
      "role": "I led the team’s frame concept design, assembly, and validation.",
      "approach": "We built the frame from CNC-cut plywood and used a reused steering column and 26-inch wheels.",
      "evidence": "We evaluated the prototype against a 200 lb rider load with a factor of safety of 3. The bike fit in a 50 × 32 × 9 in. travel bag."
    },
    {
      "id": "monoblock-filler",
      "title": "Compact Monoblock Pill Bottle Filler & Capper",
      "category": "Packaging automation",
      "summary": "An automated system for filling and capping pharmaceutical pill bottles in small batches.",
      "image": "images/monoblock-filler.png",
      "alt": "Concept rendering of a compact machine moving pill bottles between filling and capping stations",
      "caption": "",
      "format": "IDEC",
      "introduction": "Small-batch pharmaceutical manufacturers need affordable equipment that packages pills consistently. Our team set out to design, build, and test a compact machine that fills and caps bottles in one unit.",
      "role": "I led a team of 10, coordinated work across subsystems, and worked on the motion system.",
      "approach": "We coordinated the subsystems to move bottles through filling and capping stations and monitor their position. Input from Norwalt and Omega Design helped us prioritize repeatability, simple mechanics, operating time, energy use, and cost.",
      "evidence": "In a three-hour test, the filler dispensed 30 pills per bottle in 3.4 seconds, below the 5-second target, with no observed jams or spills. The rotary table moved bottles between stations with no observed motion failures. Automatic cap placement succeeded in 3 of 12 trials. In a separate test with caps already in place, the tightening mechanism fully tightened all 12 caps.",
      "takeaway": "Improving automatic cap placement is the priority for making the full machine more reliable."
    },
    {
      "id": "z-axis-stage",
      "title": "High-Precision Motorized Z-Axis Stage",
      "category": "Mechatronics · Embedded controls",
      "summary": "A motorized stage for micrometer-level positioning during critical lithography equipment transitions.",
      "image": "images/lithography.png",
      "alt": "Concept illustration of an optical assembly above a silicon wafer in a lithography chamber",
      "caption": "Lithography equipment concept illustration",
      "format": "IDEC",
      "introduction": "Sensitive lithography components need precise, controlled motion during critical equipment transitions. I designed a motorized Z-axis stage for automated deployment to help protect these components.",
      "role": "I developed the embedded control logic, integrated position feedback, and executed the prototype validation plan.",
      "approach": "I used sensor feedback in a closed loop for real-time position control and collected motion data to compare against the positioning specifications.",
      "evidence": "The prototype achieved micrometer-level positioning accuracy in validation."
    },
    {
      "id": "cmu-buggy-simulation",
      "title": "Autonomous Driving on the CMU Buggy Course",
      "category": "Vehicle controls · Robotics simulation",
      "summary": "Vehicle control, path planning, and localization for a simulated Tesla Model 3 on Carnegie Mellon's Buggy course.",
      "image": "images/buggy.jpg",
      "alt": "Runners push two streamlined buggies along the course.",
      "caption": "CMU Buggy race photo for course context.",
      "format": "IMRD",
      "introduction": "Simulation lets engineers evaluate autonomous driving strategies before deploying them on a physical vehicle. The objective was to navigate Carnegie Mellon’s Buggy course in a simulated Tesla Model 3.",
      "role": "I developed the vehicle controller and implemented path planning and localization for the simulated vehicle.",
      "approach": "I linearized the nonlinear vehicle model and designed PID controllers for steering and speed. After checking controllability and stabilizability, I designed lateral controllers using pole placement and optimal control. I implemented A* path planning and used extended Kalman filter SLAM to estimate the vehicle’s pose and map its surroundings without the simulator’s default sensor input.",
      "evidence": "In the class race, the simulated car completed a lap in 120 seconds with an average error of 0.4 m."
    }
  ],
  // Drafts kept here for later editing. Only projects above appear on the site.
  "draftProjects": [
    {
      "id": "fixture",
      "title": "Modular Test Fixture",
      "category": "Prototyping",
      "summary": "Improve the repeatability of a bench testing setup.",
      "image": "images/fixture.png",
      "imageAlt": "Bench test fixture with locating pins and clamps",
      "colors": "#303e57,#5c7c9d",
      "shape": "17% 45% 17% 45%",
      "description": "Repositioning a sample between trials makes measurements harder to compare. Design an adjustable alignment fixture and test it across repeated setups. I translated alignment requirements into CAD drawings and measured setup variation. [Add setup time and variation before and after the fixture.] Repeatable tests could reduce material waste during prototype development.",
      "imageCaption": "Concept illustration"
    },
    {
      "id": "route",
      "title": "Accessible Route Audit",
      "category": "Human-centered engineering",
      "summary": "Document barriers along a sample pedestrian route.",
      "image": "images/route.png",
      "imageAlt": "Pedestrian crossing with a curb ramp and tactile paving",
      "colors": "#5a2742,#ac5773",
      "shape": "48% 17% 48% 17%",
      "description": "Standard maps may omit curb, surface, and crossing conditions that shape accessibility. Record field observations with a shared rubric and verify ambiguous observations with a second pass. I drafted the observation rubric and summarized recurring barriers on the route. [Add route length, audit scope, and the most frequent barriers.] A clearer record of barriers could help prioritize improvements for pedestrians.",
      "imageCaption": "Concept illustration"
    }
  ],
  "memo": {
    "to": "Professor Wolfe",
    "date": "[Submission date]",
    "url": "",
    "audience": "[Identify your target employer, team, and role. Explain what skills it values.]",
    "choices": "[Connect your project choices and individual contributions to the employer’s priority skills.]",
    "design": "[Explain how the homepage, navigation, layout, and figures help recruiters understand your work.]"
  }
};
