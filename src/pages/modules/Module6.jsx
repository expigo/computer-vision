import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Brain, ExternalLink } from 'lucide-react'
import CodeBlock from '../../components/code/CodeBlock'
import Quiz from '../../components/quiz/Quiz'
import 'katex/dist/katex.min.css'
import { InlineMath, BlockMath } from 'react-katex'

const Module6 = () => {
  const quizQuestions = [
    {
      question: 'What is the difference between semantic and instance segmentation?',
      options: [
        'Semantic is faster',
        'Semantic labels pixels by class; instance separates individual objects',
        'Instance only works with two classes',
        'Semantic uses deeper networks'
      ],
      correctAnswer: 1,
      explanation: 'Semantic segmentation assigns a class label to each pixel. Instance segmentation additionally distinguishes between different instances of the same class.'
    },
    {
      question: 'What makes U-Net particularly effective for medical image segmentation?',
      options: [
        'Faster training',
        'Skip connections preserving spatial information',
        'Smaller model size',
        'No need for annotations'
      ],
      correctAnswer: 1,
      explanation: 'U-Net\'s skip connections from encoder to decoder preserve fine-grained spatial information lost during downsampling, crucial for precise segmentation.'
    },
    {
      question: 'How does Mask R-CNN extend Faster R-CNN?',
      options: [
        'Adds a mask prediction branch',
        'Uses different backbone',
        'Removes RPN',
        'Only works on medical images'
      ],
      correctAnswer: 0,
      explanation: 'Mask R-CNN adds a parallel mask prediction branch to Faster R-CNN, predicting segmentation masks alongside bounding boxes and classes.'
    },
    {
      question: 'What is panoptic segmentation?',
      options: [
        'Only semantic segmentation',
        'Only instance segmentation',
        'Unified task combining semantic and instance segmentation',
        'Segmentation for panoramic images'
      ],
      correctAnswer: 2,
      explanation: 'Panoptic segmentation unifies semantic segmentation (stuff like sky, road) and instance segmentation (things like cars, people).'
    }
  ]

  const pythonCode = `import torch
import segmentation_models_pytorch as smp
from torch.utils.data import DataLoader

# U-Net for Semantic Segmentation
model = smp.Unet(
    encoder_name='resnet34',
    encoder_weights='imagenet',
    in_channels=3,
    classes=21  # Pascal VOC classes
)

# Training
optimizer = torch.optim.Adam(model.parameters(), lr=0.001)
criterion = smp.losses.DiceLoss(mode='multiclass')

for images, masks in train_loader:
    optimizer.zero_grad()
    outputs = model(images)
    loss = criterion(outputs, masks)
    loss.backward()
    optimizer.step()

# Mask R-CNN for Instance Segmentation
from torchvision.models.detection import maskrcnn_resnet50_fpn

model = maskrcnn_resnet50_fpn(pretrained=True)
model.eval()

predictions = model(images)
# predictions[0]['masks']: segmentation masks
# predictions[0]['boxes']: bounding boxes
# predictions[0]['labels']: class labels`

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
            <h1 className="text-4xl font-bold">Module 6</h1>
          </div>
          <h2 className="text-3xl font-bold">Image Segmentation</h2>
          <p className="text-xl text-primary-100 mt-2">
            Semantic, instance, and panoptic segmentation with FCN, U-Net, and Mask R-CNN
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">Introduction</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Image segmentation assigns a label to every pixel, enabling dense predictions for applications
            like autonomous driving, medical imaging, and scene understanding.
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            1. Types of Segmentation
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Semantic</h4>
              <p className="text-sm text-gray-700">Classifies each pixel into a category (e.g., road, car, person)</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Instance</h4>
              <p className="text-sm text-gray-700">Distinguishes individual objects of the same class</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h4 className="font-bold text-lg mb-3 text-primary-700">Panoptic</h4>
              <p className="text-sm text-gray-700">Combines semantic (stuff) and instance (things) segmentation</p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            2. FCN & U-Net
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">Fully Convolutional Network (FCN)</h4>
            <ul className="list-disc list-inside space-y-2">
              <li>Replaces FC layers with convolutional layers</li>
              <li>Upsampling layers restore spatial resolution</li>
              <li>Skip connections combine coarse and fine features</li>
            </ul>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
            <h4 className="font-bold text-lg mb-2">U-Net Architecture</h4>
            <p className="mb-3">Encoder-decoder with skip connections:</p>
            <ol className="list-decimal list-inside space-y-2">
              <li><strong>Encoder:</strong> Downsampling path extracts features</li>
              <li><strong>Bottleneck:</strong> Lowest resolution, highest semantics</li>
              <li><strong>Decoder:</strong> Upsampling path recovers resolution</li>
              <li><strong>Skip connections:</strong> Concatenate encoder features</li>
            </ol>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">
            3. Mask R-CNN
          </h2>

          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h4 className="font-bold text-lg mb-3">Architecture</h4>
            <p className="text-gray-700 mb-3">Extends Faster R-CNN with mask prediction:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Backbone: ResNet-FPN</li>
              <li>RPN: Generates proposals</li>
              <li>RoIAlign: Preserves spatial accuracy</li>
              <li>Three heads: box, class, mask</li>
            </ul>
          </div>

          <CodeBlock code={pythonCode} language="python" title="segmentation.py" />
        </section>

        <Quiz questions={quizQuestions} title="Module 6 Quiz" />

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 border-b-4 border-primary-600 pb-2">Resources</h2>
          <div className="bg-gray-100 rounded-lg p-6">
            <ul className="space-y-3">
              <li>
                <a href="https://arxiv.org/abs/1411.4038" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  Fully Convolutional Networks (FCN Paper)
                </a>
              </li>
              <li>
                <a href="https://arxiv.org/abs/1505.04597" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  U-Net: Convolutional Networks for Biomedical Image Segmentation
                </a>
              </li>
              <li>
                <a href="https://arxiv.org/abs/1703.06870" target="_blank" rel="noopener noreferrer"
                   className="text-primary-600 hover:text-primary-700 font-medium">
                  Mask R-CNN Paper
                </a>
              </li>
            </ul>
          </div>
        </section>

        <div className="flex justify-between items-center pt-8 border-t-2 border-gray-200">
          <Link to="/module/5" className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Previous: Object Detection</span>
          </Link>
          <Link to="/module/7" className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            <span>Next: 3D Vision</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Module6
