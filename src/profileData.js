export const profile = {
  name: 'Wei Yi',
  role: 'Power Electronics Engineer',
  location: 'China',
  availability: '专注于高频电源与电力电子系统开发',
  email: 'wyi058103@gmail.com',
  summary:
    '专注于开关电源、电力电子变换技术及控制系统设计，关注高效率、高功率密度电源方案开发，具备电路分析、仿真验证及工程实现能力.',
  heroNote: '围绕拓扑选择、磁性元件设计、器件应力、热管理与波形验证构建可靠的 SMPS 设计流程.',
}

export const strengths = [
  '关注高效率、高功率密度和可靠性，把电路设计、控制策略和工程实现结合起来。',
  '熟悉开关电源基本拓扑，重视仿真验证、参数计算、器件选型和调试过程。',
  '希望在新能源、电源模块、电机驱动和智能电网相关方向持续深入。'
]

export const skills = [
  {
    title: '电力电子方向',
    items: ['Buck', 'Boost', 'Flyback', 'LLC', 'PFC']
  },
  {
    title: '仿真与分析',
    items: ['MATLAB', 'Simulink', 'LTspice', 'PSIM']
  },
  {
    title: '硬件与控制',
    items: ['MOSFET驱动', '磁性元件', 'PCB设计', '闭环控制', 'EMI基础']
  }
]

export const skillLevels = [
  { name: 'Power Electronics', level: 80 },
  { name: 'MATLAB/Simulink', level: 70 },
  { name: 'LTspice', level: 80 },
  { name: 'PCB Design', level: 60 },
  { name: 'Embedded Control', level: 50 }
]

export const projects = [
  {
    title: '65W Flyback Adapter Design',
    topology: 'Offline Flyback / AC-DC Adapter',
    parameters: ['输入 85~265VAC', '输出 19V / 3.42A'],
    efficiency: '89%',
    keyDevices: ['Flyback Transformer', 'MOSFET', 'Optocoupler', 'TL431'],
    tools: ['LTspice', 'MATLAB']
  },
  {
    title: '400W LLC Resonant Converter',
    topology: 'LLC Resonant / DC-DC Stage',
    parameters: ['输入 390VDC', '输出 48V', '频率 80kHz~150kHz'],
    efficiency: '95% 目标效率',
    keyDevices: ['Half-Bridge MOSFET', 'LLC Transformer', 'Resonant Capacitor', 'SR MOSFET'],
    tools: ['LLC', 'ZVS', 'High Frequency']
  },
  {
    title: 'Buck Converter Prototype',
    topology: 'Synchronous Buck / DC-DC Prototype',
    parameters: ['输入 24V', '输出 12V', '输出电流 5A', '纹波 <50mV'],
    efficiency: '高效率原型验证',
    keyDevices: ['Power MOSFET', 'Gate Driver', 'Output Inductor', 'Low-ESR Capacitor'],
    tools: ['Buck', 'PCB', 'Oscilloscope']
  }
]

export const experience = [
  {
    period: '2024 - 至今',
    title: '开关电源工程师方向',
    description: '围绕高频开关电源、电力电子变换器和控制系统展开学习与项目积累，重点关注效率、功率密度、器件选型和工程可靠性。'
  },
  {
    period: '2023 - 2024',
    title: '电力电子基础积累',
    description: '学习 Buck、Boost、Flyback、LLC 等典型拓扑，结合 MATLAB、Simulink、LTspice 等工具进行仿真分析。'
  },
  {
    period: '2022 - 2023',
    title: '电气工程基础',
    description: '建立电路、电机、电力系统、自动控制和模拟电子技术基础，为后续电力电子与开关电源方向打基础。'
  }
]

export const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'GitHub', value: 'github.com/wyi058103', href: 'https://github.com/wyi058103' },
  { label: '方向', value: 'Power Electronics / SMPS', href: '#projects' }
]
