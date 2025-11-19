import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Brain, ExternalLink } from 'lucide-react'
import CodeBlock from '../../components/code/CodeBlock'
import Quiz from '../../components/quiz/Quiz'
import 'katex/dist/katex.min.css'
import { InlineMath, BlockMath } from 'react-katex'

const Module4 = () => {
  const quizQuestions = [
    {
      question: 'What is the main advantage of convolutional layers over fully connected layers in image processing?',
      options: [
        'Fewer parameters due to weight sharing',
        'More parameters for better accuracy',
        'Faster training on CPUs',
        'Better for text processing'
      ],
      correctAnswer: 0,
      explanation: 'Convolutional layers use weight sharing (same kernel across the image), dramatically reducing parameters while preserving spatial information.'
    },
    {
      question: 'What problem do skip connections in ResNet solve?',
      options: [
        'Overfitting',
        'Vanishing gradients in very deep networks',
        'Slow inference',
        'Large memory usage'
      ],
      correctAnswer: 1,
      explanation: 'Skip connections allow gradients to flow directly through the network, solving the vanishing gradient problem in very deep networks.'
    },
    {
      question: 'What is the purpose of batch normalization?',
      options: [
        'Reduce overfitting only',
        'Normalize input images',
        'Stabilize and accelerate training',
        'Reduce model size'
      ],
      correctAnswer: 2,
      explanation: 'Batch normalization normalizes layer inputs during training, stabilizing training and allowing higher learning rates.'
    },
    {
      question: 'In transfer learning, what layers are typically fine-tuned first?',
      options: [
        'All layers simultaneously',
        'First convolutional layers',
        'Last fully connected layers',
        'Middle layers only'
      ],
      correctAnswer: 2,
      explanation: 'The last layers (classifier head) are fine-tuned first as early layers learn general features while later layers are task-specific.'
    }
  ]

  const pythonCNN = `import torch
import torch.nn as nn
import torch.nn.functional as F

class SimpleCNN(nn.Module):
    """
    Simple CNN for image classification.
    
    Architecture:
    - Conv layers with ReLU activation
    - MaxPooling for downsampling
    - Fully connected layers for classification
    """
    def __init__(self, num_classes=10):
        super(SimpleCNN, self).__init__()
        
        # Convolutional layers
        self.conv1 = nn.Conv2d(3, 32, kernel_size=3, padding=1)
        self.conv2 = nn.Conv2d(32, 64, kernel_size=3, padding=1)
        self.conv3 = nn.Conv2d(64, 128, kernel_size=3, padding=1)
        
        # Pooling layer
        self.pool = nn.MaxPool2d(2, 2)
        
        # Batch normalization
        self.bn1 = nn.BatchNorm2d(32)
        self.bn2 = nn.BatchNorm2d(64)
        self.bn3 = nn.BatchNorm2d(128)
        
        # Fully connected layers
        self.fc1 = nn.Linear(128 * 4 * 4, 512)
        self.fc2 = nn.Linear(512, num_classes)
        
        # Dropout for regularization
        self.dropout = nn.Dropout(0.5)
    
    def forward(self, x):
        # Conv block 1
        x = self.pool(F.relu(self.bn1(self.conv1(x))))
        
        # Conv block 2
        x = self.pool(F.relu(self.bn2(self.conv2(x))))
        
        # Conv block 3
        x = self.pool(F.relu(self.bn3(self.conv3(x))))
        
        # Flatten
        x = x.view(-1, 128 * 4 * 4)
        
        # FC layers
        x = F.relu(self.fc1(x))
        x = self.dropout(x)
        x = self.fc2(x)
        
        return x

# Create model
model = SimpleCNN(num_classes=10)
print(model)
print(f"Total parameters: {sum(p.numel() for p in model.parameters()):,}")`

  const pythonResNet = `import torch
import torch.nn as nn

class ResidualBlock(nn.Module):
    """
    Residual block with skip connection.
    Output = F(x) + x
    """
    def __init__(self, in_channels, out_channels, stride=1):
        super(ResidualBlock, self).__init__()
        
        self.conv1 = nn.Conv2d(in_channels, out_channels, 3, stride, 1)
        self.bn1 = nn.BatchNorm2d(out_channels)
        self.conv2 = nn.Conv2d(out_channels, out_channels, 3, 1, 1)
        self.bn2 = nn.BatchNorm2d(out_channels)
        
        # Skip connection with 1x1 conv if dimensions change
        self.skip = nn.Sequential()
        if stride != 1 or in_channels != out_channels:
            self.skip = nn.Sequential(
                nn.Conv2d(in_channels, out_channels, 1, stride),
                nn.BatchNorm2d(out_channels)
            )
    
    def forward(self, x):
        identity = x
        
        out = F.relu(self.bn1(self.conv1(x)))
        out = self.bn2(self.conv2(out))
        
        out += self.skip(identity)  # Skip connection
        out = F.relu(out)
        
        return out

class ResNet18(nn.Module):
    """Simplified ResNet-18 architecture."""
    def __init__(self, num_classes=1000):
        super(ResNet18, self).__init__()
        
        self.conv1 = nn.Conv2d(3, 64, 7, 2, 3)
        self.bn1 = nn.BatchNorm2d(64)
        self.pool = nn.MaxPool2d(3, 2, 1)
        
        # Residual blocks
        self.layer1 = self._make_layer(64, 64, 2, stride=1)
        self.layer2 = self._make_layer(64, 128, 2, stride=2)
        self.layer3 = self._make_layer(128, 256, 2, stride=2)
        self.layer4 = self._make_layer(256, 512, 2, stride=2)
        
        self.avgpool = nn.AdaptiveAvgPool2d((1, 1))
        self.fc = nn.Linear(512, num_classes)
    
    def _make_layer(self, in_channels, out_channels, num_blocks, stride):
        layers = []
        layers.append(ResidualBlock(in_channels, out_channels, stride))
        for _ in range(1, num_blocks):
            layers.append(ResidualBlock(out_channels, out_channels))
        return nn.Sequential(*layers)
    
    def forward(self, x):
        x = F.relu(self.bn1(self.conv1(x)))
        x = self.pool(x)
        
        x = self.layer1(x)
        x = self.layer2(x)
        x = self.layer3(x)
        x = self.layer4(x)
        
        x = self.avgpool(x)
        x = torch.flatten(x, 1)
        x = self.fc(x)
        
        return x`

  const pythonTraining = `import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader
from torchvision import datasets, transforms

# Data augmentation and normalization
transform_train = transforms.Compose([
    transforms.RandomHorizontalFlip(),
    transforms.RandomCrop(32, padding=4),
    transforms.ColorJitter(brightness=0.2, contrast=0.2),
    transforms.ToTensor(),
    transforms.Normalize((0.485, 0.456, 0.406), (0.229, 0.224, 0.225))
])

transform_test = transforms.Compose([
    transforms.ToTensor(),
    transforms.Normalize((0.485, 0.456, 0.406), (0.229, 0.224, 0.225))
])

# Load datasets
train_dataset = datasets.CIFAR10(root='./data', train=True, download=True, transform=transform_train)
test_dataset = datasets.CIFAR10(root='./data', train=False, download=True, transform=transform_test)

train_loader = DataLoader(train_dataset, batch_size=128, shuffle=True, num_workers=2)
test_loader = DataLoader(test_dataset, batch_size=128, shuffle=False, num_workers=2)

# Initialize model, loss, optimizer
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
model = SimpleCNN(num_classes=10).to(device)
criterion = nn.CrossEntropyLoss()
optimizer = optim.Adam(model.parameters(), lr=0.001)
scheduler = optim.lr_scheduler.CosineAnnealingLR(optimizer, T_max=200)

def train_epoch(model, loader, criterion, optimizer):
    model.train()
    running_loss = 0.0
    correct = 0
    total = 0
    
    for images, labels in loader:
        images, labels = images.to(device), labels.to(device)
        
        optimizer.zero_grad()
        outputs = model(images)
        loss = criterion(outputs, labels)
        loss.backward()
        optimizer.step()
        
        running_loss += loss.item()
        _, predicted = outputs.max(1)
        total += labels.size(0)
        correct += predicted.eq(labels).sum().item()
    
    return running_loss / len(loader), 100. * correct / total

def validate(model, loader, criterion):
    model.eval()
    running_loss = 0.0
    correct = 0
    total = 0
    
    with torch.no_grad():
        for images, labels in loader:
            images, labels = images.to(device), labels.to(device)
            outputs = model(images)
            loss = criterion(outputs, labels)
            
            running_loss += loss.item()
            _, predicted = outputs.max(1)
            total += labels.size(0)
            correct += predicted.eq(labels).sum().item()
    
    return running_loss / len(loader), 100. * correct / total

# Training loop
num_epochs = 100
best_acc = 0

for epoch in range(num_epochs):
    train_loss, train_acc = train_epoch(model, train_loader, criterion, optimizer)
    val_loss, val_acc = validate(model, test_loader, criterion)
    scheduler.step()
    
    print(f'Epoch {epoch+1}/{num_epochs}:')
    print(f'  Train Loss: {train_loss:.4f}, Train Acc: {train_acc:.2f}%')
    print(f'  Val Loss: {val_loss:.4f}, Val Acc: {val_acc:.2f}%')
    
    if val_acc > best_acc:
        best_acc = val_acc
        torch.save(model.state_dict(), 'best_model.pth')

print(f'Best validation accuracy: {best_acc:.2f}%')`

  const pythonTransfer = `import torch
import torch.nn as nn
from torchvision import models, transforms

# Load pretrained ResNet50
model = models.resnet50(pretrained=True)

# Freeze all layers
for param in model.parameters():
    param.requires_grad = False

# Replace last layer for new task
num_features = model.fc.in_features
model.fc = nn.Linear(num_features, 10)  # 10 classes

# Only train the last layer initially
optimizer = optim.Adam(model.fc.parameters(), lr=0.001)

# After initial training, fine-tune more layers
for param in model.layer4.parameters():
    param.requires_grad = True

optimizer = optim.Adam([
    {'params': model.layer4.parameters(), 'lr': 0.0001},
    {'params': model.fc.parameters(), 'lr': 0.001}
])

# Feature extraction (no gradient computation)
model.eval()
with torch.no_grad():
    features = model(images)  # Extract features for other tasks`

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center space-x-3 mb-4">
            <BookOpen className="w-10 h-10" />
            <h1 className="text-4xl font-bold">Module 4</h1>
          </div>
          <h2 className="text-3xl font-bold">Deep Learning for Computer Vision</h2>
          <p className="text-xl text-primary-100 mt-2">
            CNNs, architectures, training techniques, transfer learning, and optimization
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">Introduction</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Deep learning has revolutionized computer vision, achieving superhuman performance on many tasks.
            Convolutional Neural Networks (CNNs) are specifically designed for image data, exploiting spatial
            structure and translation invariance.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            1. Convolutional Neural Networks
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">Key Components</h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h5 className="font-semibold text-primary-700">Convolutional Layer</h5>
                <BlockMath math="y_{ij} = \sum_m \sum_n w_{mn} \cdot x_{(i+m)(j+n)} + b" />
                <p className="text-sm text-gray-600 mt-2">Learns spatial features through weight sharing</p>
              </div>
              <div>
                <h5 className="font-semibold text-primary-700">Pooling Layer</h5>
                <BlockMath math="y_{ij} = \max_{m,n} x_{(2i+m)(2j+n)}" />
                <p className="text-sm text-gray-600 mt-2">Downsamples and provides translation invariance</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6 rounded">
            <h4 className="font-bold text-lg mb-2">Why CNNs for Images?</h4>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Parameter sharing:</strong> Same kernel applied across image → fewer parameters</li>
              <li><strong>Spatial hierarchy:</strong> Early layers detect edges, later layers detect objects</li>
              <li><strong>Translation equivariance:</strong> Feature detection works regardless of position</li>
            </ul>
          </div>

          <CodeBlock code={pythonCNN} language="python" title="simple_cnn.py" />
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            2. Classic Architectures
          </h2>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">LeNet-5 (1998)</h4>
              <p className="text-sm text-gray-700">First successful CNN for digit recognition (MNIST)</p>
              <p className="text-xs text-gray-500 mt-2">7 layers, ~60K parameters</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">AlexNet (2012)</h4>
              <p className="text-sm text-gray-700">Sparked deep learning revolution, won ImageNet 2012</p>
              <p className="text-xs text-gray-500 mt-2">8 layers, ~60M parameters, used ReLU and dropout</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">VGG-16 (2014)</h4>
              <p className="text-sm text-gray-700">Uniform architecture with 3×3 convolutions</p>
              <p className="text-xs text-gray-500 mt-2">16 layers, ~138M parameters</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">ResNet (2015)</h4>
              <p className="text-sm text-gray-700">Skip connections enable very deep networks (152+ layers)</p>
              <p className="text-xs text-gray-500 mt-2">Solved vanishing gradient problem</p>
            </div>
          </div>

          <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded mb-6">
            <h4 className="font-bold mb-2 flex items-center">
              <Brain className="w-5 h-5 mr-2" />
              ResNet Skip Connections
            </h4>
            <BlockMath math="y = F(x, \{W_i\}) + x" />
            <p className="mt-2">Residual learning: learn the residual F(x) instead of H(x) = F(x) + x directly</p>
          </div>

          <CodeBlock code={pythonResNet} language="python" title="resnet.py" />
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            3. Training Techniques
          </h2>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-white p-4 rounded-lg shadow">
              <h5 className="font-bold mb-2">Data Augmentation</h5>
              <ul className="text-sm space-y-1">
                <li>• Flips & rotations</li>
                <li>• Crops & scaling</li>
                <li>• Color jittering</li>
                <li>• Mixup/CutMix</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h5 className="font-bold mb-2">Regularization</h5>
              <ul className="text-sm space-y-1">
                <li>• Dropout (p=0.5)</li>
                <li>• L2 weight decay</li>
                <li>• Batch normalization</li>
                <li>• Early stopping</li>
              </ul>
            </div>
            <div className="bg-white p-4 rounded-lg shadow">
              <h5 className="font-bold mb-2">Optimization</h5>
              <ul className="text-sm space-y-1">
                <li>• Adam optimizer</li>
                <li>• Learning rate scheduling</li>
                <li>• Gradient clipping</li>
                <li>• Warm-up strategies</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">Batch Normalization</h4>
            <BlockMath math="\hat{x} = \frac{x - \mu_B}{\sqrt{\sigma_B^2 + \epsilon}}" />
            <BlockMath math="y = \gamma \hat{x} + \beta" />
            <p className="mt-3 text-gray-700">Normalizes inputs to each layer, stabilizing training and allowing higher learning rates</p>
          </div>

          <CodeBlock code={pythonTraining} language="python" title="training.py" />
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            4. Transfer Learning
          </h2>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 mb-6 rounded">
            <h4 className="font-bold text-lg mb-2">Why Transfer Learning?</h4>
            <p>Pretrained models on large datasets (ImageNet) learn general features that transfer to new tasks:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Early layers: edges, colors, textures (general)</li>
              <li>Middle layers: patterns, shapes (semi-specific)</li>
              <li>Late layers: high-level features (task-specific)</li>
            </ul>
          </div>

          <div className="space-y-4">
            <div className="flex items-start">
              <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">1</div>
              <div>
                <h5 className="font-bold">Feature Extraction</h5>
                <p className="text-sm text-gray-700">Freeze all weights, train only classifier head</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="bg-primary-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold mr-3">2</div>
              <div>
                <h5 className="font-bold">Fine-tuning</h5>
                <p className="text-sm text-gray-700">Unfreeze later layers, train with lower learning rate</p>
              </div>
            </div>
          </div>

          <CodeBlock code={pythonTransfer} language="python" title="transfer_learning.py" />
        </section>

        <Quiz questions={quizQuestions} title="Module 4 Quiz" />

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">Resources</h2>
          <div className="bg-gray-100 rounded-lg p-6">
            <ul className="space-y-3">
              <li>
                <a href="http://cs231n.stanford.edu/" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  Stanford CS231n: CNNs for Visual Recognition
                </a>
              </li>
              <li>
                <a href="https://arxiv.org/abs/1512.03385" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  Deep Residual Learning (ResNet Paper)
                </a>
              </li>
              <li>
                <a href="https://pytorch.org/tutorials/beginner/transfer_learning_tutorial.html" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  PyTorch Transfer Learning Tutorial
                </a>
              </li>
            </ul>
          </div>
        </section>

        <div className="flex justify-between items-center pt-8 border-t-2 border-gray-200">
          <Link to="/module/3" className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Previous: Feature Detection</span>
          </Link>
          <Link to="/module/5" className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            <span>Next: Object Detection</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Module4
